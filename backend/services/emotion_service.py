"""Emotion analysis using j-hartmann/emotion-english-distilroberta-base."""
from collections import defaultdict
from functools import lru_cache

MODEL_NAME = "j-hartmann/emotion-english-distilroberta-base"
CHUNK_TOKENS = 400  # safely under the model's 512-token limit

EMOTION_RECOMMENDATIONS = {
    "joy": "Keep nurturing what brings you happiness! Consider sharing your good energy with someone today.",
    "sadness": "It's okay to feel sad. Try a short walk, listen to comforting music, or reach out to a friend.",
    "anger": "Take a few deep breaths. Physical activity or journaling more can help process these feelings.",
    "fear": "Acknowledge your fear — it's a natural response. Grounding exercises or talking to someone can help.",
    "surprise": "Unexpected moments can be powerful. Reflect on what surprised you and why.",
    "disgust": "Strong reactions reveal our values. Consider what boundaries might need attention.",
    "neutral": "A balanced state of mind. This is a great time for planning or creative thinking.",
}


@lru_cache(maxsize=1)
def _load():
    """Load tokenizer + model once, on first use (not at import time)."""
    from transformers import AutoTokenizer, pipeline
    tokenizer = AutoTokenizer.from_pretrained(MODEL_NAME)
    clf = pipeline(
        "text-classification",
        model=MODEL_NAME,
        tokenizer=tokenizer,
        top_k=None,
        truncation=True,
        max_length=512,
    )
    return tokenizer, clf


def _score_text(text: str) -> list[dict]:
    """Split long text into chunks, classify each, return length-weighted average scores."""
    if not text or not text.strip():
        raise ValueError("Text must not be blank")

    tokenizer, clf = _load()
    ids = tokenizer.encode(text, add_special_tokens=False)
    if not ids:
        raise ValueError("Text produced no tokens")

    totals = defaultdict(float)
    for i in range(0, len(ids), CHUNK_TOKENS):
        piece = ids[i:i + CHUNK_TOKENS]
        for r in clf(tokenizer.decode(piece))[0]:
            totals[r["label"]] += r["score"] * len(piece)

    n = len(ids)
    return sorted(
        ({"label": k, "score": v / n} for k, v in totals.items()),
        key=lambda x: x["score"],
        reverse=True,
    )


def detect_emotion(text: str):
    """Returns (emotion, confidence). Kept for backward compatibility."""
    top = _score_text(text)[0]
    return top["label"], top["score"]


def analyze_emotion(text: str) -> dict:
    """Full breakdown: primary/secondary emotion, all scores, recommendation."""
    scores = _score_text(text)
    primary, secondary = scores[0], scores[1]
    return {
        "primary_emotion": primary["label"],
        "confidence": round(primary["score"], 4),
        "secondary_emotion": secondary["label"],
        "secondary_confidence": round(secondary["score"], 4),
        "all_emotions": {r["label"]: round(r["score"], 4) for r in scores},
        "recommendation": EMOTION_RECOMMENDATIONS.get(primary["label"], ""),
    }