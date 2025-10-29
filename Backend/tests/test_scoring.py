from app.services.bias_detector import analyze_text

def test_detect_basic_term():
    text = "We need a rockstar developer who is young and energetic."
    res = analyze_text(text)
    assert "spans" in res
    spans = res["spans"]
    # expect at least rockstar and young matched
    found_terms = [s["term"].lower() for s in spans]
    assert any("rockstar" in t for t in found_terms)
    assert any("young" in t for t in found_terms)
    assert "scores" in res
    assert res["scores"]["overall"] <= 100
