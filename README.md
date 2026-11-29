# SunoSeva — Voice-First Civic Complaint Platform

**Making civic reporting simpler, faster and more accessible.**

SunoSeva is a civic complaint platform designed to help citizens report potholes and damaged roads. Users can submit complaints, provide location details, receive a unique complaint reference ID and track complaint status.

## 🌐 Live Application

- **Frontend:** https://sunoseva-frontend.vercel.app
- **Backend API:** https://suno-seva.vercel.app
- **API Documentation:** https://suno-seva.vercel.app/docs
- **GitHub Repository:** https://github.com/ispreetkaurshergill-ai/SunoSeva

## 🚨 Problem Statement

Citizens frequently encounter potholes and damaged roads but face difficulties reporting these problems and tracking their resolution.

SunoSeva aims to simplify this process through a centralized digital complaint reporting and tracking platform.

## 💡 Our Solution

SunoSeva provides a simple interface where citizens can report road-related issues, submit location information, receive unique complaint IDs and monitor complaint status.

## ✨ Key Features

- **User Authentication:** Secure registration and login.
- **Complaint Reporting:** Report potholes and damaged roads.
- **Location Information:** Submit geographical coordinates and location details.
- **Unique Reference ID:** Every complaint receives a unique tracking reference.
- **Complaint Tracking:** Track submitted complaints using reference IDs.
- **User Dashboard:** View submitted complaints and their current statuses.
- **Multilingual Interface:** Language options for English, Hindi, Kannada and Bengali.
- **Responsive Navigation:** Accessible across desktop and mobile devices.
- **Persistent Database:** Store user accounts and complaint records using PostgreSQL in the deployed environment.
- **Docker Support:** Run frontend and backend together using Docker Compose.

## 🛠️ Technology Stack

| Component | Technology |
|---|---|
| Frontend | React, TypeScript, Vite |
| Backend | Python, FastAPI |
| Database | PostgreSQL (Neon for deployment), SQLite (local Docker) |
| Authentication | Session-based authentication |
| Deployment | Vercel |
| Containerization | Docker, Docker Compose |

## 🏗️ Project Architecture

```text
SunoSeva/
│
├── backend/
│   ├── app/
│   │   ├── database/
│   │   │   └── db.py
│   │   ├── routers/
│   │   │   ├── auth.py
│   │   │   └── complaints.py
│   │   ├── security.py
│   │   └── main.py
│   ├── Dockerfile
│   └── requirements.txt
│
├── frontend/
│   ├── src/
│   ├── public/
│   ├── Dockerfile
│   └── vercel.json
│
├── docker-compose.yml
├── .env.example
├── .gitignore
└── README.md
```

## 🚀 Run Locally Using Docker

### Prerequisites

- Docker
- Docker Compose

### 1. Clone the repository

```bash
git clone https://github.com/ispreetkaurshergill-ai/SunoSeva.git
cd SunoSeva
```

### 2. Start the application

```bash
docker compose up --build
```

No `.env` file or external API key is required for the local Docker prototype.

### 3. Access the application

| Service | URL |
|---|---|
| Frontend | http://localhost:5173 |
| Backend | http://localhost:8000 |
| API Documentation | http://localhost:8000/docs |
| Health Check | http://localhost:8000/api/health |

### 4. Stop the application

Press `Ctrl + C`.

To stop containers:

```bash
docker compose down
```

The Docker volume preserves local database records between container restarts. Do not use `docker compose down -v` unless you intentionally want to delete that volume.

## 🗄️ Database

SunoSeva supports two database configurations:

- **Local Docker:** SQLite with persistent Docker volume storage.
- **Deployed application:** PostgreSQL hosted on Neon.

The backend initializes the required tables automatically during startup.

Database records include:
- User accounts
- Complaint details
- Unique complaint reference IDs
- Complaint statuses
- Complaint history

## 🔄 Application Workflow

1. Register or log in.
2. Navigate to the complaint reporting section.
3. Select the complaint category.
4. Enter the description and location.
5. Submit the complaint.
6. Receive a unique reference ID.
7. View submitted complaints in the dashboard.
8. Track complaint status.

## 🔐 Security

- Passwords are stored as password hashes.
- Session-based authentication protects user-specific operations.
- Environment secrets are excluded from Git using `.gitignore`.
- Production database credentials are configured through deployment environment variables.

## 📈 Future Scope

- Integration with municipal complaint management systems.
- AI-powered complaint classification.
- Image-based road damage detection.
- Map-based complaint visualization.
- Automated complaint prioritization.
- Notifications for complaint status updates.
- Integration with civic authorities.

## 👥 Team

**Project:** SunoSeva  
**Institution:** Guru Nanak Dev Engineering College (GNDEC), Bidar

## 🎯 Vision

To make civic issue reporting accessible, transparent and convenient by connecting citizens with a streamlined digital complaint management system.

---

**SunoSeva — Report. Track. Improve.**