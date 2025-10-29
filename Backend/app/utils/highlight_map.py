# app/utils/highlight_map.py

def build_spans(matches: list[str], normalized_text: str, original_text: str) -> list[dict]:
    """
    Build highlight spans based on bias word matches.

    Args:
        matches (list[str]): The list of detected biased words.
        normalized_text (str): The lowercase / cleaned version of the text.
        original_text (str): The original text (for accurate index mapping).

    Returns:
        list[dict]: List of spans like:
            [
                {"word": "leader", "start": 45, "end": 51, "context": "a strong leader and..."},
                ...
            ]
    """
    spans = []
    lowered_text = normalized_text.lower()

    for word in matches:
        start = 0
        word_lower = word.lower()
        while True:
            index = lowered_text.find(word_lower, start)
            if index == -1:
                break

            # Use original_text for accurate span indexing
            original_index = original_text.lower().find(word_lower, index)

            if original_index != -1:
                spans.append({
                    "word": word,
                    "start": original_index,
                    "end": original_index + len(word),
                    "context": original_text[max(0, original_index - 20): original_index + len(word) + 20]
                })

            start = index + len(word)

    return spans


# Example test (optional)
if __name__ == "__main__":
    text = "We are hiring a confident manager and an inspiring leader."
    normalized = text.lower()
    matches = ["confident", "leader"]
    print(build_spans(matches, normalized, text))
