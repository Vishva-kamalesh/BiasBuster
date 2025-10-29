# Lexicon entries.
# term is lowercased and may be a regex. severity ∈ (0,1]. replacements list has suggested neutral alternatives.

LEXICON = [
    # gendered / masculine-coded
    {"term": r"\brockstar\b", "category": "seniority", "severity": 0.8, "replacements": ["experienced professional", "strong contributor"]},
    {"term": r"\bchairman\b", "category": "gendered", "severity": 0.7, "replacements": ["chair", "chairperson"]},
    {"term": r"\bmanpower\b", "category": "gendered", "severity": 0.6, "replacements": ["workforce", "team"]},
    {"term": r"\bsalesman\b", "category": "gendered", "severity": 0.6, "replacements": ["salesperson", "sales representative"]},
    {"term": r"\bson of a gun\b", "category": "colloquial", "severity": 0.5, "replacements": ["person"]},

    # masculine-coded adjectives
    {"term": r"\bassertive\b", "category": "gendered", "severity": 0.4, "replacements": ["confident"]},
    {"term": r"\baggressive\b", "category": "tone", "severity": 0.6, "replacements": ["driven", "proactive"]},

    # age
    {"term": r"\byoung\b", "category": "age", "severity": 0.6, "replacements": ["early-career", "motivated"]},
    {"term": r"\byoung and energetic\b", "category": "age", "severity": 0.7, "replacements": ["motivated and dynamic"]},

    # ability / ableist
    {"term": r"\bable-bodied\b", "category": "ability", "severity": 0.8, "replacements": ["able to perform", "physically able"]},
    {"term": r"\bhandicapped\b", "category": "ability", "severity": 0.9, "replacements": ["person with a disability"]},

    # cultural / language
    {"term": r"\bnative english speaker\b", "category": "language", "severity": 0.6, "replacements": ["proficient in English", "fluent English (if required)"]},
    {"term": r"\bnative speaker\b", "category": "language", "severity": 0.5, "replacements": ["fluent", "proficient"]},

    # seniority bias
    {"term": r"\bjunior\b", "category": "seniority", "severity": 0.3, "replacements": ["entry-level", "early-career"]},
    {"term": r"\bsenior\b", "category": "seniority", "severity": 0.1, "replacements": ["experienced", "lead"]},

    # sample general
    {"term": r"\bteam player\b", "category": "culture", "severity": 0.2, "replacements": ["collaborative", "works well with others"]},
]

# Export convenience
def get_lexicon():
    return LEXICON
