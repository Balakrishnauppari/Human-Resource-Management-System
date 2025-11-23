# 🚀 HRMS Full-Stack Project

A complete **Human Resource Management System** built using **React (Frontend)** and **Node.js + Express + SQLite (Backend)** with JWT Authentication.

---

##  1. Clone the Repository

```bash
git clone <https://github.com/Balakrishnauppari/Human-Resource-Management-System.git>
cd hrms
```

---

##  2. Backend Setup

```bash
cd backend
npm install
```

###  Start Backend

```bash
npm start
```

---

##  3. Create Environment File

Create a file named **.env** inside `backend/`:

```
PORT=5000
JWT_SECRET=your_jwt_secret_key
DATABASE_URL=./database/hrms.db
```

<------------------------------------------------->

##  4. Frontend Setup

```bash
cd ../frontend
npm install
npm start
```

---

##  5. Project Structure

```
hrms/
├─ backend/
│  ├─ src/
│  │  ├─ controllers/
│  │  ├─ middlewares/
│  │  ├─ routes/
│  │  └─ database/
├─ frontend/
│  └─ src/
```

---

## 📦 Installed Packages

### **Backend Packages**

* express
* sqlite3
* bcryptjs
* jsonwebtoken
* dotenv
* cors
* nodemon (dev)

### **Frontend Packages**

* react
* react-dom
* react-router-dom
* axios

---

## ⚙️ 6. Features

* User Login / Logout (JWT)
* Employee Management (Add / List / View)
* Team Management
* Protected Routes using Middleware
* SQLite Lightweight Database

---

## ▶️ 7. Running the Project

* Backend → **[http://localhost:5000](http://localhost:5000)**
* Frontend → **[http://localhost:3000](http://localhost:3000)**

Both should run simultaneously.

---

## Notes

* Make sure Node.js is installed.
* Use Postman to test APIs.
* Frontend automatically connects to backend via API URLs.

---

## Project Ready!

Your full-stack HRMS system is now up and running.

## Thank You sir/madam for this is great opportunity for learning 
## [name:Uppari Balakrishna]
   [Date:23-11-2025]

