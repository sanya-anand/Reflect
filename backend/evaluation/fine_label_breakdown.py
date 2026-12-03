from collections import Counter
from datasets import load_dataset
from evaluation.evaluate_goemotions import FINE_TO_EKMAN, predict

ds = load_dataset("google-research-datasets/go_emotions", "simplified", split="test")
names = ds.features["labels"].feature.names

rows = []
for r in ds:
    fine = [names[i] for i in r["labels"]]
    if len({FINE_TO_EKMAN[f] for f in fine}) == 1:
        rows.append((r["text"], fine))

preds, _ = predict([t for t, _ in rows])

total, to_neutral = Counter(), Counter()
for (text, fine), p in zip(rows, preds):
    if FINE_TO_EKMAN[fine[0]] == "joy":
        for f in fine:
            total[f] += 1
            if p == "neutral":
                to_neutral[f] += 1

for f, n in total.most_common():
    print(f"{f:12} {to_neutral[f]:4}/{n:4} predicted neutral ({to_neutral[f] / n:.0%})")
    