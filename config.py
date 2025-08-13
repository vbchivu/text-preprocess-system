import os


class Config:
    """
    Base configuration class.

    Contains default settings and loads sensitive information from environment variables
    to keep them out of the source code.
    """

    # A secret key is needed for session management and other security features in Flask.
    # It's best practice to load this from an environment variable.
    SECRET_KEY = os.environ.get("SECRET_KEY", "a_default_secret_key_for_development")

    # Defines the path for the temporary folder where files will be uploaded and processed.
    # os.path.dirname(__file__) gets the directory of the current file (config.py).
    TEMP_FOLDER = os.path.join(os.path.dirname(__file__), "temp")
