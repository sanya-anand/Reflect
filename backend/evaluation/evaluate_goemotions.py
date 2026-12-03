"""Zero-shot evaluation of REFLECT's emotion model on GoEmotions (Ekman 7-class).

Run from backend/:   python -m evaluation.evaluate_goemotions
"""
import json
import statistics
import time
from collections import Counter
from pathlib import Path

from datasets import load_dataset
from sklearn.metrics import accuracy_score, classification_report, confusion_matrix, f1_score

from services.emotion_service import _load

OUT_DIR = Path(__file__).parent
LABELS = ["anger", "disgust", "fear", "joy", "neutral", "sadness", "surprise"]

# GoEmotions' 27 fine-grained labels grouped into Ekman's 6 emotions + neutral.
# Verify against: github.com/google-research/google-research/tree/master/goemotions/data
EKMAN = {
    "anger": ["anger", "annoyance", "disapproval"],
    "disgust": ["disgust"],
    "fear": ["fear", "nervousness"],
    "joy": ["joy", "amusement", "approval", "excitement", "gratitude", "love",
            "optimism", "relief", "pride", "admiration", "desire", "caring"],
    "sadness": ["sadness", "disappointment", "embarrassment", "grief", "remorse"],
    "surprise": ["surprise", "realization", "confusion", "curiosity"],
    "neutral": ["neutral"],
}
FINE_TO_EKMAN = {fine: coarse for coarse, fines in EKMAN.items() for fine in fines}


def load_test_set():
    ds = load_dataset("google-research-datasets/go_emotions", "simplified", split="test")
    names = ds.features["labels"].feature.names
    texts, y_true, dropped = [], [], 0
    for row in ds:
        mapped = {FINE_TO_EKMAN[names[i]] for i in row["labels"]}
        if len(mapped) != 1:      # keep only comments with a single Ekman class
            dropped += 1
            continue
        texts.append(row["text"])
        y_true.append(mapped.pop())
    return texts, y_true, len(ds), dropped


def predict(texts):
    _, clf = _load()
    start = time.perf_counter()
    outputs = clf(texts, batch_size=32)
    elapsed = time.perf_counter() - start
    preds = [max(scores, key=lambda s: s["score"])["label"] for scores in outputs]
    return preds, elapsed


def measure_latency(texts, n=200):
    _, clf = _load()
    clf(texts[0])  # warm-up
    times = []
    for t in texts[:n]:
        start = time.perf_counter()
        clf(t)
        times.append((time.perf_counter() - start) * 1000)
    times.sort()
    return statistics.median(times), times[int(0.95 * len(times))]


def main():
    texts, y_true, total, dropped = load_test_set()
    print(f"Test set: {total} comments, kept {len(texts)}, dropped {dropped} (multi-class)")

    y_pred, elapsed = predict(texts)
    median_ms, p95_ms = measure_latency(texts)

    majority = Counter(y_true).most_common(1)[0][0]
    y_base = [majority] * len(y_true)

    results = {
        "n_total": total,
        "n_evaluated": len(texts),
        "n_dropped_multiclass": dropped,
        "model": "j-hartmann/emotion-english-distilroberta-base (zero-shot)",
        "accuracy": accuracy_score(y_true, y_pred),
        "macro_f1": f1_score(y_true, y_pred, labels=LABELS, average="macro", zero_division=0),
        "weighted_f1": f1_score(y_true, y_pred, labels=LABELS, average="weighted", zero_division=0),
        "baseline_majority_class": majority,
        "baseline_accuracy": accuracy_score(y_true, y_base),
        "baseline_macro_f1": f1_score(y_true, y_base, labels=LABELS, average="macro", zero_division=0),
        "latency_median_ms": round(median_ms, 1),
        "latency_p95_ms": round(p95_ms, 1),
        "batch_throughput_per_sec": round(len(texts) / elapsed, 1),
        "per_class": classification_report(
            y_true, y_pred, labels=LABELS, output_dict=True, zero_division=0
        ),
        "confusion_matrix": {
            "labels": LABELS,
            "matrix": confusion_matrix(y_true, y_pred, labels=LABELS).tolist(),
        },
    }
    (OUT_DIR / "results.json").write_text(json.dumps(results, indent=2))

    print(f"\nAccuracy:   {results['accuracy']:.3f}   (always '{majority}': {results['baseline_accuracy']:.3f})")
    print(f"Macro-F1:   {results['macro_f1']:.3f}   (always '{majority}': {results['baseline_macro_f1']:.3f})")
    print(f"Latency:    median {median_ms:.0f} ms, p95 {p95_ms:.0f} ms (CPU, single request)")
    print("\nPer-class:")
    print(classification_report(y_true, y_pred, labels=LABELS, zero_division=0))
    print("Confusion matrix (rows = true, cols = predicted):")
    print("            " + " ".join(f"{l[:5]:>6}" for l in LABELS))
    for lab, row in zip(LABELS, results["confusion_matrix"]["matrix"]):
        print(f"{lab:>10}  " + " ".join(f"{v:>6}" for v in row))


if __name__ == "__main__":
    main()