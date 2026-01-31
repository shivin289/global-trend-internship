# Task Manager Web Application

This is a **Full Stack Task Management Web Application** built for the **Global Trend Full Stack Development Internship Assignment**.  
Users can create, view, update, and delete tasks. Data is stored in **PostgreSQL** and the backend is built with **Django + Django REST Framework**. The frontend uses **React (Vite)** with basic CSS.

---

## 🛠 Tech Stack

| Layer       | Technology |
|------------|------------|
| Frontend   | React, Vite, JavaScript, CSS |
| Backend    | Python, Django, Django REST Framework |
| Database   | PostgreSQL |
| Tools      | VS Code, Postman (optional), Git, GitHub |

---

## 📁 Project Structure


global-trend-internship/
├── backend/ # Django backend
│ ├── manage.py
│ ├── taskmanager/
│ └── tasks/
├── frontend/ # React frontend (Vite)
│ ├── package.json
│ └── src/
├── .gitignore
└── README.md

## 💻 Setup Instructions

### 1. Backend

1. Go to backend folder:
```bash
cd backend

Create virtual environment:

python -m venv venv
source venv/bin/activate  # Linux/Mac
venv\Scripts\activate     # Windows

Install dependencies:

pip install -r requirements.txt

Configure PostgreSQL:

Create a database (e.g., taskdb)

Update taskmanager/settings.py with your credentials

Run migrations:

python manage.py migrate


Start backend server:

python manage.py runserver


Frontend

Go to frontend folder:

cd frontend


Install dependencies:

npm install


Start frontend server:

npm run dev



---

### 3️⃣ API Endpoints
Fix the table markdown:

```markdown
## 🔗 API Endpoints

| Endpoint               | Method | Description               |
|------------------------|--------|---------------------------|
| /api/tasks/            | GET    | Fetch all tasks           |
| /api/tasks/            | POST   | Create a new task         |
| /api/tasks/<id>/       | GET    | Fetch task by ID          |
| /api/tasks/<id>/       | PUT    | Update task by ID         |
| /api/tasks/<id>/       | DELETE | Delete task by ID         |

## ✅ Features

- Add, view, delete tasks
- Tasks persist in PostgreSQL
- Admin panel (/admin) available
- Responsive React frontend
