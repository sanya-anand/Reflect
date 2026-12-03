from datasets import load_dataset
from sklearn.metrics import accuracy_score, f1_score

from evaluation.evaluate_goemotions import FINE_TO_EKMAN, LABELS, predict

# Stance/cognitive labels with no clean Ekman equivalent. Chosen AFTER inspecting errors (post-hoc).
AMBIGUOUS = {"approval", "disapproval", "caring", "optimism", "desire",
             "realization", "curiosity", "confusion"}

ds = load_dataset("google-research-datasets/go_emotions", "simplified", split="test")
names = ds.features["labels"].feature.names

texts, y_true, ambiguous = [], [], []
for r in ds:
    fine = [names[i] for i in r["labels"]]
    mapped = {FINE_TO_EKMAN[f] for f in fine}
    if len(mapped) != 1:
        continue
    texts.append(r["text"])
    y_true.append(mapped.pop())
    ambiguous.append(any(f in AMBIGUOUS for f in fine))

preds, _ = predict(texts)


def report(name, idx):
    yt = [y_true[i] for i in idx]
    yp = [preds[i] for i in idx]
    acc = accuracy_score(yt, yp)
    f1 = f1_score(yt, yp, labels=LABELS, average="macro", zero_division=0)
    print(f"{name:26} n={len(idx):5}  accuracy={acc:.3f}  macro-F1={f1:.3f}")


report("all single-class", range(len(texts)))
report("core labels only", [i for i, a in enumerate(ambiguous) if not a])
report("ambiguous labels only", [i for i, a in enumerate(ambiguous) if a])