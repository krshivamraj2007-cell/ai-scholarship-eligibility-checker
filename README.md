# 🎓 AI Scholarship & Government Scheme Eligibility Checker

An AI-powered web application that helps students discover scholarships and government schemes based on their academic details, personal profile, and eligibility criteria.

ScholarAI combines a rule-based eligibility checking system with a locally running AI assistant to provide personalized scholarship recommendations and guidance.

## 📌 Problem Statement

Many students are unaware of government scholarships and financial assistance schemes available to them. Finding relevant schemes and understanding their eligibility requirements can be difficult and time-consuming.

ScholarAI aims to simplify this process by providing a centralized platform where students can explore government schemes, check eligibility, and receive AI-powered guidance.

## 🎯 Objectives

- Simplify scholarship and government scheme discovery.
- Evaluate student eligibility using predefined criteria.
- Provide personalized scheme recommendations.
- Offer AI-powered assistance for scholarship-related queries.
- Make scheme information and official application links easily accessible.

## ✨ Features

- **Student Registration & Login:** Secure authentication using JWT.
- **Student Profile Management:** Maintain academic and personal information.
- **Scholarship Eligibility Checking:** Evaluate student profiles against scheme criteria.
- **Government Schemes Directory:** Explore available government schemes.
- **Scheme Details:** View scheme descriptions, benefits, eligibility information, and official links.
- **AI-Powered Assistant:** Ask scholarship-related questions through a conversational chatbot.
- **Personalized Recommendations:** Receive eligible and potentially eligible scheme suggestions.

## 🛠️ Technology Stack

| Component | Technology |
|---|---|
| Frontend | React.js |
| Backend | Python, FastAPI |
| Database | PostgreSQL |
| AI Integration | Ollama |
| AI Model | Llama 3.2:3B |
| Authentication | JWT |
| API Testing | Swagger UI |
| Version Control | Git & GitHub |

## 🏗️ System Architecture

```text
             STUDENT
                |
                v
        REACT FRONTEND
                |
                v
         FASTAPI BACKEND
                |
        +-------+--------+
        |                |
        v                v
   POSTGRESQL       ELIGIBILITY
    DATABASE          ENGINE
        |                |
        +-------+--------+
                |
                v
          OLLAMA AI
          LLAMA 3.2
                |
                v
       AI RESPONSE &
      RECOMMENDATIONS
                |
                v
          REACT UI
```

## ⚙️ How It Works

1. Students register and log in to the application.
2. Students provide their academic and personal details.
3. The backend retrieves the student profile from PostgreSQL.
4. The eligibility engine evaluates the profile against available scheme criteria.
5. Schemes are categorized as eligible, potentially eligible, or not eligible.
6. The AI assistant uses the eligibility results and scheme information to provide conversational guidance.
7. Students can explore scheme details and visit official websites.

**Note:** Potentially eligible schemes may require additional information or verification before eligibility can be confirmed.

## 🚀 Getting Started

### Prerequisites

- Python
- Node.js and npm
- PostgreSQL
- Ollama

### 1. Clone the Repository

```bash
git clone https://github.com/krshivamraj2007-cell/ai-scholarship-eligibility-checker.git

cd ai-scholarship-eligibility-checker
```

### 2. Start PostgreSQL

Make sure PostgreSQL is running and create/configure the project database.

### 3. Start Ollama

Install Ollama and pull the required model:

```bash
ollama pull llama3.2:3b
```

Start the Ollama service if it is not already running:

```bash
ollama serve
```

### 4. Start the Backend

```bash
cd backend

python -m venv venv

source venv/bin/activate

pip install -r requirements.txt

uvicorn main:app --reload
```

Backend URL:

http://127.0.0.1:8000

Swagger API documentation:

http://127.0.0.1:8000/docs

### 5. Start the Frontend

Open another terminal:

```bash
cd frontend

npm install

npm run dev
```

Frontend URL:

http://localhost:5173

**Configuration:** Configure your PostgreSQL connection and other required environment settings according to the backend configuration before starting the application.

## 🔌 Important API Endpoints

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/government-schemes` | Retrieve government schemes |
| GET | `/eligible-schemes/{user_id}` | Check scheme eligibility |
| POST | `/ai-chat` | Interact with the AI assistant |

Additional authentication and profile endpoints are available in the backend API documentation.

## 🗄️ Database

The application uses PostgreSQL to store student profiles, authentication information, and government scheme information.

The scheme directory currently contains 12 active scheme records.

## 🔮 Future Scope

- Document verification and automated document checklists.
- Scholarship application deadline notifications.
- More advanced recommendation techniques.
- Integration with additional official scholarship databases.
- Deployment for wider student access.

## 👨‍💻 Project Status

Core functionality implemented. Testing, documentation, and final submission preparation are in progress.

## 📂 GitHub Repository

[AI Scholarship & Government Scheme Eligibility Checker](https://github.com/krshivamraj2007-cell/ai-scholarship-eligibility-checker)

---

**ScholarAI – Making Scholarship Discovery Easier with AI.**