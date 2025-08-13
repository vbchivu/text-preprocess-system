#!/bin/bash

# This script downloads the necessary NLTK data for the text preprocessing module.
# Run this once before starting the Flask application for the first time.

echo "🐍 Downloading ALL NLTK data packages..."

# Use a Python one-liner to download all available packages.
# This is more robust and prevents missing resource errors.
python -c "import nltk; nltk.download('all')"

echo "✅ NLTK data downloaded successfully."