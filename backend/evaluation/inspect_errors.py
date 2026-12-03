import random
from evaluation.evaluate_goemotions import load_test_set, predict

texts, y_true, *_ = load_test_set()
texts, y_true = texts[:1000], y_true[:1000]
y_pred, _ = predict(texts)

random.seed(0)
for want_true, want_pred in [("joy", "neutral"), ("anger", "disgust"), ("neutral", "disgust")]:
    errs = [t for t, a, b in zip(texts, y_true, y_pred) if a == want_true and b == want_pred]
    print(f"\n--- true={want_true}, predicted={want_pred} ({len(errs)} in this sample)")
    for t in random.sample(errs, min(6, len(errs))):
        print("  *", t[:140])
        