import re
import unidecode
from nltk.corpus import stopwords
from nltk.tokenize import word_tokenize
from nltk.stem import WordNetLemmatizer
from autocorrect import Speller
from bs4 import BeautifulSoup
import nltk
from .contraction_map import (
    CONTRACTION_MAP,
)  # Assuming contraction_map.py is in the same directory

# --- NLTK Data and Globals Setup ---
# This code expects NLTK data to be pre-downloaded via setup.sh.
try:
    STOPLIST = set(stopwords.words("english"))
except LookupError:
    print("❌ Error: NLTK 'stopwords' not found. Please run `bash setup.sh` first.")
    exit(1)

# These objects are created once when the module is loaded for efficiency.
SPELL = Speller(lang="en")
LEMMATIZER = WordNetLemmatizer()

# --- String-Level Utility Functions ---


def remove_newlines_tabs(text: str) -> str:
    """Removes newlines, tabs, and unnecessary slashes from text."""
    return (
        text.replace("\\n", " ")
        .replace("\n", " ")
        .replace("\t", " ")
        .replace("\\", " ")
    )


def strip_html_tags(text: str) -> str:
    """Removes HTML tags from text."""
    return BeautifulSoup(text, "html.parser").get_text(separator=" ")


def remove_links(text: str) -> str:
    """Removes URLs from text."""
    return re.sub(r"http\S+", "", text)


def remove_whitespace(text: str) -> str:
    """Removes extra whitespace from text."""
    return re.sub(r"\s+", " ", text).strip()


def accented_characters_removal(text: str) -> str:
    """Converts accented characters to their ASCII equivalents (e.g., café -> cafe)."""
    return unidecode.unidecode(text)


def lower_casing_text(text: str) -> str:
    """Converts text to lowercase."""
    return text.lower()


def expand_contractions(text: str) -> str:
    """Expands contractions based on the CONTRACTION_MAP (e.g., "don't" -> "do not")."""
    tokens = text.split(" ")
    return " ".join([CONTRACTION_MAP.get(word, word) for word in tokens])


def removing_special_characters(text: str) -> str:
    """Removes all characters that are not letters, numbers, or spaces."""
    return re.sub(r"[^a-zA-Z0-9\s]", "", text)


# --- Token-Level Utility Functions ---


def removing_stopwords(tokens: list) -> list:
    """Removes common English stopwords from a list of tokens."""
    return [word for word in tokens if word.lower() not in STOPLIST]


def lemmatization(tokens: list) -> list:
    """Reduces words to their base or dictionary form (lemmatization)."""
    return [LEMMATIZER.lemmatize(token, "v") for token in tokens]


# --- Main Preprocessing Pipeline ---


def apply_preprocessing(text: str, options: dict) -> str | list:
    """
    Applies a series of text cleaning steps based on the provided options.
    This pipeline is optimized to tokenize the text only once for performance.

    Args:
        text (str): The raw text string to process.
        options (dict): A dictionary where keys are step names and values are booleans.

    Returns:
        str | list: The processed text as a string or a list of tokens if 'tokenize' is True.
    """
    if not isinstance(text, str) or not text.strip():
        return "MISSING_DATA"

    # --- Stage 1: String-level Preprocessing ---
    if options.get("remove_newlines_tabs"):
        text = remove_newlines_tabs(text)
    if options.get("strip_html_tags"):
        text = strip_html_tags(text)
    if options.get("remove_urls"):
        text = remove_links(text)
    if options.get("remove_accented_characters"):
        text = accented_characters_removal(text)
    if options.get("expand_contractions"):
        text = expand_contractions(text)
    if options.get("convert_to_lowercase"):
        text = lower_casing_text(text)
    if options.get("remove_special_characters"):
        text = removing_special_characters(text)
    text = remove_whitespace(text)

    # --- Stage 2: Tokenization ---
    tokens = word_tokenize(text)

    # --- Stage 3: Token-level Preprocessing ---
    if options.get("remove_stopwords"):
        tokens = removing_stopwords(tokens)
    if options.get("lemmatize"):
        tokens = lemmatization(tokens)

    # --- Stage 4: Final Output ---
    if options.get("tokenize"):
        return tokens

    return " ".join(tokens)
