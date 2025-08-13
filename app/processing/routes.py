import os
import uuid
import pandas as pd
from flask import Blueprint, request, jsonify, current_app, send_file
from werkzeug.utils import secure_filename
from app.services.text_preprocessing import apply_preprocessing

# Create a Blueprint named 'processing'. Blueprints help organize related routes.
bp = Blueprint("processing", __name__)


@bp.route("/upload", methods=["POST"])
def upload_file():
    """Handles CSV file uploads, validates it, and returns a preview."""
    if "file" not in request.files:
        return jsonify({"error": "No file part in the request"}), 400

    file = request.files["file"]
    if file.filename == "":
        return jsonify({"error": "No file selected"}), 400

    # Sanitize the filename and create a unique, safe name to store on the server.
    filename = secure_filename(file.filename)
    unique_id = str(uuid.uuid4())
    safe_filename = f"{unique_id}_{filename}"
    temp_file_path = os.path.join(current_app.config["TEMP_FOLDER"], safe_filename)

    try:
        file.save(temp_file_path)
        df = pd.read_csv(temp_file_path, encoding="utf-8-sig")
        df.columns = df.columns.str.strip()

        # Return a preview of the data, the column names, and a safe file ID.
        return jsonify(
            {
                "preview": df.head(10).to_json(orient="records"),
                "columns": df.columns.tolist(),
                "file_id": safe_filename,
            }
        )
    except Exception as e:
        current_app.logger.error(f"Error during file upload: {e}")
        return (
            jsonify({"error": "An internal error occurred while processing the file."}),
            500,
        )


@bp.route("/process", methods=["POST"])
def process_data():
    """
    Processes the uploaded file based on a flexible column mapping.
    This endpoint now supports in-place updates and creating new columns for each source.
    """
    data = request.json
    # The 'column_mappings' is now expected to be a list of objects.
    column_mappings = data.get("column_mappings", [])
    options = data.get("options", {})
    file_id = data.get("file_id")

    if not all([file_id, column_mappings]):
        return (
            jsonify({"error": "Missing required data: file_id and column_mappings"}),
            400,
        )

    # Securely reconstruct the path and validate it.
    file_path = os.path.abspath(
        os.path.join(current_app.config["TEMP_FOLDER"], file_id)
    )
    if not file_path.startswith(os.path.abspath(current_app.config["TEMP_FOLDER"])):
        return jsonify({"error": "Invalid file access attempt"}), 403

    processed_filename = f"processed_{file_id}"
    processed_file_path = os.path.join(
        current_app.config["TEMP_FOLDER"], processed_filename
    )

    try:
        df = pd.read_csv(file_path, encoding="utf-8-sig")

        # --- NEW FLEXIBLE PROCESSING LOGIC ---
        columns_to_check_for_empty = []
        for mapping in column_mappings:
            source_col = mapping.get("source")
            new_col_name = mapping.get("new")

            if not source_col or source_col not in df.columns:
                return (
                    jsonify(
                        {"error": f"Invalid or missing source column: '{source_col}'"}
                    ),
                    400,
                )

            # Default to in-place update if 'new' is not specified.
            target_col = source_col

            if new_col_name:
                if new_col_name is True:  # Auto-generate new column name
                    target_col = f"{source_col}_processed"
                else:  # Use user-specified new column name
                    target_col = str(new_col_name)

            current_app.logger.info(f"Processing '{source_col}' -> '{target_col}'")

            # Apply preprocessing from the source column to the target column.
            df[target_col] = df[source_col].apply(
                lambda x: apply_preprocessing(x, options) if isinstance(x, str) else x
            )
            # Keep track of which columns have been processed.
            columns_to_check_for_empty.append(target_col)

        # Efficiently remove empty records if the option is selected.
        if options.get("remove_empty_records"):
            # Use the list of processed columns for checking.
            df[columns_to_check_for_empty] = df[columns_to_check_for_empty].replace(
                r"^\s*$", pd.NA, regex=True
            )
            df.dropna(subset=columns_to_check_for_empty, inplace=True)

        df.to_csv(processed_file_path, index=False)

        # Return a preview of the processed data and a URL to download the full file.
        return jsonify(
            {
                "preview": df.head(10).to_json(orient="records"),
                "download_url": f"/api/download?file_id={processed_filename}",
                "file_id": processed_filename,
            }
        )
    except Exception as e:
        current_app.logger.error(f"Error during data processing: {e}")
        return (
            jsonify({"error": "An internal error occurred during data processing."}),
            500,
        )


@bp.route("/download", methods=["GET"])
def download_file():
    """Allows the client to download a processed file."""
    file_id = request.args.get("file_id")
    if not file_id:
        return jsonify({"error": "file_id not provided"}), 400

    # Securely validate the path before serving the file.
    file_path = os.path.abspath(
        os.path.join(current_app.config["TEMP_FOLDER"], file_id)
    )
    if not file_path.startswith(os.path.abspath(current_app.config["TEMP_FOLDER"])):
        return jsonify({"error": "File not found or access denied"}), 404

    try:
        return send_file(file_path, mimetype="text/csv", as_attachment=True)
    except FileNotFoundError:
        return jsonify({"error": "File not found"}), 404
    except Exception as e:
        current_app.logger.error(f"Failed to download file: {e}")
        return (
            jsonify(
                {"error": "An internal error occurred while downloading the file."}
            ),
            500,
        )
