# MERN Personal Task Manager

A full-stack **Personal Task Manager** application built with the MERN stack (MongoDB, Express.js, React.js, Node.js).  
The app allows users to securely register, log in, and manage daily tasks with full CRUD functionality.

---

## Table of Contents

1. [Introduction](#introduction)  
2. [Project Structure](#project-structure)  
3. [Setup](#setup)  
4. [Frontend Layout](#frontend-layout)  
5. [Backend Layout](#backend-layout)  
6. [Database](#database)  
7. [Implementation](#implementation)  
8. [Integration & Testing](#integration--testing)  
9. [Deployment](#deployment)  
10. [Submission](#submission)  
11. [Evaluation](#evaluation)  
12. [Conclusion](#conclusion)  

---

## Introduction

The Personal Task Manager allows users to:

- Register and log in securely
- Add, view, update, and delete tasks
- Track completed and pending tasks

It demonstrates best practices in full-stack JavaScript development and deployment.

---
## Project Structure

mern-task-manager/
├── client/                 # React frontend
│   ├── public/             # Static files (index.html, favicon, etc.)
│   └── src/                # React source code
│       ├── components/     # Reusable UI components ( Forms, Modals)
│       ├── pages/          # Pages (Login, Register, Dashboard)
│       ├── App.js          # Main App component with routing
│       └── index.js        # Entry point
│
├── server/                 # Node.js + Express backend
│   ├── controllers/        # Controller functions for routes
│   ├── models/             # Mongoose models (User, Task)
│   ├── routes/             # API routes (auth, tasks)
│   ├── middleware/         # Authentication & error handling middleware
│   ├── config/             # Database config and environment setup
│   └── app.js              # Main server file
│
├── package.json            # Project metadata and scripts
├── README.md               # Documentation
└── Procfile                # Optional: Deployment config (Heroku)

## Tech Stack Used

**Frontend:**
- **React.js** – UI library for building responsive and interactive user interfaces  
- **React Router** – Client-side routing for navigation between pages  
- **Axios** – HTTP client for API requests  
- **Redux** – State management (optional for larger apps)  
- **Tailwind CSS** – Styling and responsive design  

**Backend:**
- **Node.js** – JavaScript runtime for server-side development  
- **Express.js** – Web framework for building RESTful APIs  
- **MongoDB** – NoSQL database for storing users and tasks  
- **Mongoose** – ODM for MongoDB to manage schemas and models  
- **JWT (jsonwebtoken)** – Authentication via tokens  
- **bcryptjs** – Password hashing for security  
- **cors** – Cross-Origin Resource Sharing for frontend-backend communication  

**Dev Tools & Deployment:**
- **Vite / Create React App** – Frontend project scaffolding  
- **Postman** – API testing  
- **Git & GitHub** – Version control and repository hosting  
- **Render & Vercel** – Deployment platforms  
