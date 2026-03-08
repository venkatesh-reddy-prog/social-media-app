# 🚀 Social Media Platform

![React](https://img.shields.io/badge/Frontend-React-blue)
![Node](https://img.shields.io/badge/Backend-Node.js-green)
![Express](https://img.shields.io/badge/API-Express.js-lightgrey)
![License](https://img.shields.io/badge/License-MIT-yellow)
![Status](https://img.shields.io/badge/Project-Completed-success)

A **Full Stack Social Media Web Application** built using **React.js, Node.js, and Express.js**.
Users can create profiles, connect with friends, share posts, and interact with a simple messaging system.

---

# 🌐 Live Demo

You can run the project locally:

Frontend
http://localhost:3000

Backend API
http://localhost:5000

---

# 📸 Screenshots

## 📰 News Feed

![Feed](screenshots/feed.jpeg)

## 🔐 Login Page

![Login](screenshots/login.jpeg)

## 📝 Register Page

![Register](screenshots/register.jpeg)

## 👥 Users Page

![Users](screenshots/users.jpeg)

## 💬 Messaging Page

![Messages](screenshots/messages.jpeg)

---

# ✨ Features

### 🔐 Authentication

* User Registration
* User Login

### 📰 News Feed

* Create new posts
* View posts from users
* Real-time UI update

### 👤 User Profiles

* View registered users
* Simple profile listing

### 🤝 Friend Connections

* Send friend requests
* Basic friend request system

### 💬 Messaging

* Messaging interface
* Backend messaging API

---

# 🏗 System Architecture

```
          React Frontend
                │
                │ Axios API Calls
                ▼
         Node.js + Express API
                │
                │
        In-Memory Data Storage
```

Frontend communicates with backend using **REST APIs**.

---

# 🛠 Tech Stack

### Frontend

* React.js
* React Router
* Axios
* CSS

### Backend

* Node.js
* Express.js

### Development Tools

* Git
* GitHub
* VS Code

---

# 📂 Project Structure

```
social-media-app
│
├── backend
│   ├── models
│   ├── routes
│   ├── middleware
│   └── server.js
│
├── frontend
│   └── src
│       ├── components
│       ├── pages
│       └── App.js
│
├── screenshots
│   ├── feed.jpeg
│   ├── login.jpeg
│   ├── register.jpeg
│   ├── users.jpeg
│   └── messages.jpeg
│
└── README.md
```

---

# ⚙️ Installation & Setup

## 1️⃣ Clone the repository

```
git clone https://github.com/YOUR_GITHUB_USERNAME/social-media-app.git
```

---

## 2️⃣ Install Backend

```
cd backend
npm install
node server.js
```

Backend runs on:

```
http://localhost:5000
```

---

## 3️⃣ Install Frontend

```
cd frontend
npm install
npm start
```

Frontend runs on:

```
http://localhost:3000
```

---

# 🔌 API Endpoints

### Authentication

```
POST /api/auth/register
POST /api/auth/login
```

### Posts

```
GET /api/posts
POST /api/posts
```

### Users

```
GET /api/users
GET /api/users/search
```

### Friends

```
POST /api/friends/request
POST /api/friends/accept
```

### Messages

```
POST /api/messages
GET /api/messages/:user1/:user2
```

---

# 📈 Future Improvements

* Real-time chat using **Socket.io**
* Profile picture upload
* MongoDB database integration
* Notifications system
* Like and comment system

---

# 👨‍💻 Author

**B. Venkatesh Reddy**

Full Stack Developer
Passionate about building scalable web applications and learning new technologies.

---

# ⭐ Support

If you found this project useful, please give it a ⭐ on GitHub.
