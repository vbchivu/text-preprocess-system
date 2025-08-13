# Dockerfile (for the backend)

# Use an official Python slim image for a smaller footprint.
FROM python:3.11-slim

# Set the working directory inside the container.
WORKDIR /app

# Set an environment variable to ensure Python output is sent straight to the terminal without buffering.
ENV PYTHONUNBUFFERED 1

# Copy the requirements file first to leverage Docker's layer caching.
COPY requirements.txt .

# Install the Python dependencies.
RUN pip install --no-cache-dir -r requirements.txt

# Copy the setup script, make it executable, and run it to download NLTK data.
COPY setup.sh .
RUN chmod +x setup.sh && ./setup.sh

# Copy the entire application source code into the container.
COPY . .

# Expose the port the app runs on.
EXPOSE 5000

# The command to run the application using Gunicorn.
CMD ["gunicorn", "--bind", "0.0.0.0:5000", "run:app"]