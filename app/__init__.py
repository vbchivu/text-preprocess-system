from flask import Flask
from flask_cors import CORS
from config import Config
import os
import logging


def create_app(config_class=Config):
    """
    Application factory function.

    Creates and configures the Flask application instance.
    This pattern makes the application modular and easier to test.

    Args:
        config_class: The configuration class to use.

    Returns:
        The configured Flask app instance.
    """
    app = Flask(__name__)

    # Load configuration from the specified config object
    app.config.from_object(config_class)

    # Enable Cross-Origin Resource Sharing (CORS) for all routes
    CORS(app)

    # Configure logging
    logging.basicConfig(level=logging.INFO)

    # Ensure the temporary folder defined in the config exists
    try:
        os.makedirs(app.config["TEMP_FOLDER"], exist_ok=True)
    except OSError as e:
        app.logger.error(f"Error creating temp folder: {e}")

    # Import and register the blueprint for our processing routes
    from app.processing.routes import bp as processing_bp

    app.register_blueprint(processing_bp, url_prefix="/api")

    return app
