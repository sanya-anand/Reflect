"""Fit per-class score offsets on the validation split; report results on the test split.

Run from backend/:   python -m evaluation.calibrate
"""
import json
from pathlib import Path

import numpy as np
from datasets import load_dataset
from sklearn.metrics import accuracy_score, classification_report, f1_score

from evaluation.evaluate_goemotions import FINE_TO_EKMAN, LABELS
from services.emotion_service import _load

OUT = Path(__file__).parent / "calibration.json"
IDX = list(range(len(LABELS)))


def load_split(split):
    ds = load_dataset("google-research-datasets/go_emotions", "simplified", split=split)
    names = ds.features["labels"].feature.names
    texts, y = [], []
    for r in ds:
        mapped = {FINE_TO_EKMAN[names[i]] for i in r["labels"]}
        if len(mapped) == 1:
            texts.append(r["text"])
            y.append(LABELS.index(mapped.pop()))
    return texts, np.array(y)


def log_probs(texts):
    _, clf = _load()
    out = clf(texts, batch_size=32)
    P = np.zeros((len(texts), len(LABELS)))
    for i, scores in enumerate(out):
        for s in scores:
            P[i, LABELS.index(s["label"])] = s["score"]
    return np.log(P + 1e-9)


def macro_f1(y, P, b):
    return f1_score(y, (P + b).argmax(1), labels=IDX, average="macro", zero_division=0)


def fit_bias(y, P, passes=3, grid=np.arange(-5.0, 5.01, 0.1)):
    """Coordinate ascent: tune one class offset at a time to maximise macro-F1."""
    b = np.zeros(len(LABELS))
    for _ in range(passes):
        for c in range(len(LABELS)):
            best_f, best_v = macro_f1(y, P, b), b[c]
            for v in grid:
                trial = b.copy()
                trial[c] = v
                f = macro_f1(y, P, trial)
                if f > best_f:
                    best_f, best_v = f, v
            b[c] = best_v
    return b


def main():
    vt, vy = load_split("validation")
    tt, ty = load_split("test")
    print(f"validation n={len(vt)}, test n={len(tt)}")

    Pv, Pt = log_probs(vt), log_probs(tt)
    b = fit_bias(vy, Pv)
    zero = np.zeros(len(LABELS))

    print("\nOffsets fitted on validation:")
    for lab, v in zip(LABELS, b):
        print(f"  {lab:9} {v:+.1f}")

    results = {"offsets": dict(zip(LABELS, b.round(2).tolist()))}
    for name, y, P in [("validation", vy, Pv), ("test", ty, Pt)]:
        for tag, bias in [("before", zero), ("after", b)]:
            pred = (P + bias).argmax(1)
            acc = accuracy_score(y, pred)
            f1 = f1_score(y, pred, labels=IDX, average="macro", zero_division=0)
            print(f"{name:10} {tag:6} accuracy={acc:.3f}  macro-F1={f1:.3f}")
            results[f"{name}_{tag}"] = {"accuracy": round(acc, 4), "macro_f1": round(f1, 4)}
    OUT.write_text(json.dumps(results, indent=2))
    print("\nTest per-class, after calibration:")
    print(classification_report(ty, (Pt + b).argmax(1), labels=IDX,
                                target_names=LABELS, zero_division=0))


if __name__ == "__main__":
    main()