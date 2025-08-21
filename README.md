# Text Preprocessing Tool

A modern, full-stack web application designed to dynamically preprocess text data from CSV files. This tool provides a clean user interface and a powerful API for applying various NLP cleaning and normalization options, giving users granular control over their data transformation workflow.

## ✨ Features

- **Secure File Upload**: Upload CSV files with a clean, drag-and-drop style interface.
- **Interactive Data Preview**: Instantly view the first 10 rows of your uploaded data, which updates live after processing.
- **Flexible Per-Column Configuration**:
  - Select multiple columns to process simultaneously.
  - Choose to update columns in-place (default) or create new columns for the processed output.
  - Specify custom names for new columns or let the application auto-generate them.
- **Comprehensive Preprocessing Suite**: Apply a wide range of NLP cleaning steps, including cleaning, normalization, and refinement.
- **One-Click Download**: Download the fully processed CSV file with a single click.
- **Built-in Explanations**: Understand what each preprocessing step does with a handy built-in accordion guide.

## 🛠️ Tech Stack

| Component  | Technology Stack |
|------------|------------------|
| Frontend   | React, TypeScript, Vite, Tailwind CSS, shadcn-ui, TanStack Query |
| Backend    | Python, Flask, Pandas, NLTK |
| DevOps     | Docker, Docker Compose |

## 🚀 Getting Started

You can run this project using **Docker** (recommended for ease of use) or by setting up the frontend and backend environments manually.

### Option 1: Docker Setup (Recommended)

This method ensures a consistent environment and is the simplest way to get started.

**Prerequisites:**  

- Docker  
- Docker Compose  

**Installation & Running:**

```bash
# Clone the repository
git clone https://github.com/vbchivu/text-preprocess-system.git
cd text-preprocess-system

# Run the setup script (one time only)
bash setup.sh

# Launch the application with Docker Compose
docker-compose up --build -d
```

Access the application at: [http://localhost](http://localhost)

### Option 2: Manual Setup

Follow these steps if you prefer to run the services directly on your local machine.

**Prerequisites:**  

- Python 3.9+  
- Node.js 20+ and npm  

#### 1. Backend Setup

```bash
cd /path/to/your-repo-name

python -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate

pip install -r requirements.txt
bash setup.sh

python run.py
```

Backend will be running at: [http://localhost:5000](http://localhost:5000)

#### 2. Frontend Setup (new terminal)

```bash
cd /path/to/your-repo-name/frontend

npm install
npm run dev
```

Frontend will be running at: [http://localhost:5173](http://localhost:5173)

## 📂 Project Structure

```
text-preprocess-app/
├── app/                  # Flask backend source code
├── frontend/             # React frontend source code
├── temp/                 # (Gitignored) Temporary file storage
├── config.py             # Backend configuration
├── Dockerfile            # Dockerfile for the backend
├── docker-compose.yml    # Defines and connects all services
├── README.md             # You are here!
├── requirements.txt      # Python dependencies
└── run.py                # Backend entry point
```

## 🔮 Next Steps & Future Enhancements

- [ ] **Add Unit & Integration Tests**: pytest for backend, vitest/@testing-library/react for frontend.
- [ ] **Support More File Formats**: Excel (.xlsx), Parquet.
- [ ] **Implement User Authentication**.
- [ ] **Processing History**.
- [ ] **Connect to Cloud Storage**: AWS S3, Google Cloud.
- [ ] **Add More Preprocessing Options**: NER, sentiment analysis.

## 🤝 Contributions

Contributions are welcome! Please submit an issue or PR. For major changes, open an issue first to discuss ideas.
