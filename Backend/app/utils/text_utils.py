import re

def normalize_whitespace(text: str) -> str:
    """
    Normalize whitespace so offsets are stable for processing.
    We keep original text for final output (mapping implemented in highlight_map).
    """
    if text is None:
        return ""
    # replace \r\n with \n and collapse multiple spaces but keep counts minimal
    t = text.replace("\r\n", "\n")
    t = re.sub(r"\t", " ", t)
    # preserve newlines but normalize repeating spaces
    t = re.sub(r" {2,}", " ", t)
    return t

def safe_lower(text: str) -> str:
    return text.lower() if text else ""
