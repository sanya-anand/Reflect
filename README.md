<div align="center">
  <h1>🌟 REFLECT 🌟</h1>
  <p><strong>An AI-powered emotion-aware journaling application that helps you understand your feelings.</strong></p>

  <p>
    <img src="https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB" alt="React" />
    <img src="https://img.shields.io/badge/Vite-B73BFE?style=for-the-badge&logo=vite&logoColor=FFD62E" alt="Vite" />
    <img src="https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white" alt="Tailwind CSS" />
    <img src="https://img.shields.io/badge/FastAPI-009688?style=for-the-badge&logo=fastapi&logoColor=white" alt="FastAPI" />
    <img src="https://img.shields.io/badge/Python-3776AB?style=for-the-badge&logo=python&logoColor=white" alt="Python" />
    <img src="https://img.shields.io/badge/PyTorch-EE4C2C?style=for-the-badge&logo=pytorch&logoColor=white" alt="PyTorch" />
    <img src="https://img.shields.io/badge/SQLite-07405E?style=for-the-badge&logo=sqlite&logoColor=white" alt="SQLite" />
    <img src="https://github.com/sanya-anand/Reflect/actions/workflows/ci.yml/badge.svg" alt="CI" />
  </p>
</div>

<br />

## 📖 About The Project

**REFLECT** is an intelligent AI-powered journaling platform designed to promote mindfulness and emotional awareness. Using Natural Language Processing (NLP), it analyzes the emotions expressed in your journal entries and provides meaningful insights into your emotional well-being over time.

### ✨ Key Features

- 📝 **Smart Journaling** – Write, edit, and securely store your daily journal entries.
- 🤖 **AI Emotion Detection** – Uses a Hugging Face Transformer model (`DistilRoBERTa`) to automatically identify the primary emotion in each journal entry.
- 📊 **Analytics Dashboard** – Track mood trends and emotional patterns through interactive charts and visualizations.
- 🔐 **Secure Authentication** – JWT-based authentication ensures your personal journal entries remain private.
- 📄 **Export Support** – Export journal entries as PDF *(planned feature)*.

---

## 🛠 Tech Stack

### Frontend

- React.js (Vite)
- Tailwind CSS
- Framer Motion
- Recharts
- React Hook Form

### Backend

- FastAPI
- SQLAlchemy
- SQLite
- Hugging Face Transformers
- PyTorch
- Passlib
- Python-JOSE (JWT Authentication)

---

## 🚀 Getting Started

Follow these instructions to set up the project locally.

### Prerequisites

Make sure the following are installed:

- Node.js (v18 or higher)
- Python (v3.10 or higher)
- Git

---

## 1️⃣ Clone the Repository

```bash
git clone https://github.com/sanya-anand/reflect.git
cd reflect
```

---

## 2️⃣ Backend Setup

Navigate to the backend folder.

```bash
cd backend
```

### Create a Virtual Environment

```bash
python -m venv venv
```

### Activate the Virtual Environment

**Windows**

```bash
venv\Scripts\activate
```

**macOS/Linux**

```bash
source venv/bin/activate
```

### Install Dependencies

```bash
pip install -r requirements.txt
```

### Configure Environment Variables

Configure your environment (the app will not start without a `SECRET_KEY`):

```bash
cd backend
cp .env.example .env        # PowerShell: Copy-Item .env.example .env
python -c "import secrets; print(secrets.token_urlsafe(32))"
```

Paste the generated value as `SECRET_KEY` in `backend/.env`.

### Start the Backend

```bash
uvicorn main:app --reload
```

The backend will run at

```
http://127.0.0.1:8000
```

---

## 3️⃣ Frontend Setup

Open a new terminal.

Navigate to the frontend folder.

```bash
cd frontend
```

Install dependencies.

```bash
npm install
```

Start the development server.

```bash
npm run dev
```

The frontend will be available at

```
http://localhost:5173
```

---

## Testing

```bash
cd backend
pip install -r requirements-dev.txt
pytest -q
```

Tests also run on every push via GitHub Actions.

## 🔌 API Documentation

FastAPI automatically generates interactive API documentation.

Once the backend is running, visit:

### Swagger UI

```
http://127.0.0.1:8000/docs
```

### ReDoc

```
http://127.0.0.1:8000/redoc
```

---

## 📂 Project Structure

```text
REFLECT/
│
├── backend/
│   ├── auth/                  # Authentication logic
│   ├── models/                # SQLAlchemy models
│   ├── routes/                # API endpoints
│   ├── schemas/               # Pydantic schemas
│   ├── services/              # Business logic & NLP
│   ├── utils/                 # Helper functions
│   ├── main.py                # FastAPI entry point
│   └── requirements.txt
│
├── frontend/
│   ├── src/
│   │   ├── components/        # Reusable UI components
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── package.json
│   ├── tailwind.config.js
│   └── vite.config.js
│
└── README.md
```
## Model evaluation

The emotion model (`j-hartmann/emotion-english-distilroberta-base`) was evaluated zero-shot on the
GoEmotions test split, with its 27 fine-grained labels grouped into Ekman's six emotions plus
neutral. Comments that map to more than one class were excluded (459 of 5,427), leaving 4,968.

| Metric | Model | Majority-class baseline |
|---|---|---|
| Accuracy | 0.457 | 0.375 |
| Macro-F1 | 0.414 | 0.078 |
| Latency (CPU, single request) | 26 ms median, 33 ms p95 | n/a |

**Error analysis.** Two distinct causes:

1. *Taxonomy mismatch.* Comments labelled with stance-like emotions (approval, optimism, caring,
   desire) are predicted as neutral 46-64% of the time, versus 9-23% for joy, love and excitement,
   so grouping them into "joy" depresses recall.
2. *Genuine model weakness.* Even gratitude, admiration and amusement are predicted neutral about
   a third of the time, and profanity or negative tone is often read as disgust (precision 0.12,
   recall 0.88).

On a post-hoc "core labels" subset that excludes the ambiguous stance labels (approval,
disapproval, caring, optimism, desire, realization, curiosity, confusion; n = 3,733), accuracy is
0.540 and macro-F1 is 0.464. On the excluded subset (n = 1,235) accuracy is 0.207. The subset was
defined after inspecting errors, so the all-comments result (macro-F1 0.414) remains the headline.

**Limitations.** GoEmotions is short, public Reddit text, not private first-person journal
entries, so these numbers describe out-of-domain behaviour rather than accuracy for real users.
Results also depend on the label grouping used.

Reproduce: `pip install -r backend/evaluation/requirements.txt`, then from `backend/` run
`python -m evaluation.evaluate_goemotions`.

### Calibration experiment

Because the error analysis showed a skewed decision profile (disgust over-predicted, joy
under-predicted), I fitted one additive offset per class to the model's log-scores by coordinate
ascent on the GoEmotions **validation** split, then evaluated once on the held-out **test** split.

| Test split | Accuracy | Macro-F1 |
|---|---|---|
| Zero-shot | 0.457 | 0.414 |
| With offsets | 0.556 | 0.514 |

Per-class F1 rose for six of seven classes (disgust 0.21 to 0.48, joy 0.53 to 0.70, fear 0.48 to
0.60); neutral fell slightly (0.51 to 0.49). Disgust and fear have only 76 and 80 test examples,
so their scores are noisy.

These offsets mostly encode GoEmotions' class balance and my label grouping, and they were fitted
on Reddit comments, so they are **not applied in the app**: on private journal entries they could
push neutral or sad entries toward "joy". Reproduce with `python -m evaluation.calibrate`.