from typing import List, Dict
import math

def compute_scores(spans: List[Dict], text: str) -> Dict:
    """
    Compute per-category and overall scores.

    Approach:
    - Each span has 'severity' in (0,1].
    - Sum severities per category -> raw score.
    - Normalize by document length (words) to keep scale stable.
    - category_score = max(0, 100 - norm_value * SCALE_K)
    - overall = weighted average (equal weights).
    """

    SCALE_K = 1.0  # tuning knob
    words = len(text.split()) if text else 1
    category_raw = {}
    for s in spans:
        cat = s.get("category", "general")
        category_raw.setdefault(cat, 0.0)
        category_raw[cat] += float(s.get("severity", 0.5))

    scores_by_category = {}
    for cat, raw in category_raw.items():
        # normalize by words -> severity per 100 words
        norm = raw / (words / 100)  # e.g., raw=2, words=200 => norm=1.0
        score = max(0.0, 100.0 - (norm * SCALE_K))
        scores_by_category[cat] = round(score, 1)

    overall = 100.0
    if scores_by_category:
        overall = round(sum(scores_by_category.values()) / len(scores_by_category), 1)

    return {
        "overall": overall,
        "by_category": scores_by_category,
        "total_biased_terms": len(spans)
    }
