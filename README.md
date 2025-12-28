# 📝 Full Stack Todo App

A Full Stack Todo Application built using the MERN stack.  
This app allows users to securely sign up, log in, and manage their daily tasks with full CRUD functionality.

---

## 🚀 Features

- User authentication (Sign Up / Sign In)
- JWT-based authentication using HTTP-only browser cookies
- Create, Read, Update, and Delete Todos
- Protected routes (only logged-in users can access todos)
- Responsive frontend UI
- RESTful API architecture

---

## 🛠 Tech Stack

### Frontend
- React
- Vite
- Axios
- Tailwind CSS (if used)

### Backend
- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT (JSON Web Token)
- Cookie-based authentication

---

## 🔐 Authentication Flow

- User logs in with email and password
- Backend generates a JWT
- JWT is stored in **HTTP-only browser cookies**
- Browser automatically sends the cookie with every request
- Backend verifies JWT to authorize the user

---

## 📂 Project Structure

todo-app/
├── Backend/
│ ├── controllers/
│ ├── routes/
│ ├── models/
│ └── server.js
│
├── frontend/
│ ├── src/
│ ├── public/
│ └── vite.config.js
│
├── README.md
└── .gitignore



---

## ⚙️ Installation & Setup

### 1️⃣ Clone the repository
```bash
git clone https://github.com/your-username/todo-app.git


2️⃣Install backend dependencies
cd Backend
npm install

3️⃣Install frontend dependencies
cd ../frontend
npm install

▶️ Run the Application

Start Backend
cd Backend
npm install

Start Frontend
cd frontend
npm run dev

🌱 Environment Variables

Create a .env file inside Backend/ and add:
MONGODB_URL=your_mongodb_connection_string
JWT_SECRET_KEY=your_secret_key

🎯 Learning Outcomes

//Understanding MERN stack architecture
//JWT authentication using cookies
//REST API development
//Frontend–Backend integration
//Git & GitHub workflow



