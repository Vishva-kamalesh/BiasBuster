from typing import Dict, List

# ✅ Example bias categories and suggestions
BIAS_DICTIONARY = {
    "manager": {
        "category": "gender bias",
        "suggestion": "team lead"
    },
    "leader": {
        "category": "gender bias",
        "suggestion": "coordinator"
    },
    "confident": {
        "category": "personality bias",
        "suggestion": "capable"
    },
    "aggressive": {
        "category": "tone bias",
        "suggestion": "assertive"
    }
}


def analyze_text(text: str, language: str = "en") -> Dict:
    """
    Analyze text for biased terms and produce categorized bias insights.
    """

    spans: List[Dict] = []
    scores = {"overall": 100, "by_category": {}, "total_biased_terms": 0}
    bias_counts = {}

    lowered_text = text.lower()

    # Detect biased terms
    for word, info in BIAS_DICTIONARY.items():
        start = lowered_text.find(word)
        if start != -1:
            end = start + len(word)

            spans.append({
                "word": word,
                "start": start,
                "end": end,
                "context": text[max(0, start - 20): end + 20],
                "category": info["category"],
                "suggestion": info["suggestion"]
            })

            # Count per category
            category = info["category"]
            bias_counts[category] = bias_counts.get(category, 0) + 1

    total_biased_terms = len(spans)

    # Compute bias scores
    if total_biased_terms > 0:
        scores["overall"] = max(0, 100 - total_biased_terms * 10)
    scores["by_category"] = {
        cat: max(0, 100 - count * 15) for cat, count in bias_counts.items()
    }
    scores["total_biased_terms"] = total_biased_terms

    # Summary
    if total_biased_terms == 0:
        recommendation = "Excellent — text appears fully inclusive!"
    elif total_biased_terms <= 2:
        recommendation = "Some bias indicators found. Consider revising wording."
    else:
        recommendation = "High bias detected — significant phrasing changes recommended."

    return {
        "text": text,
        "spans": spans,
        "scores": scores,
        "summary": {
            "total_biased_terms": total_biased_terms,
            "recommendation": recommendation
        }
    }
