🚀 Full-Stack Task Dashboard
A modern, high-performance To-Do application built with a Spring Boot backend and a React (Vite) frontend. This project features a sleek Glassmorphism UI, real-time CRUD operations, and a professional dual-pane dashboard layout.

🛠 Tech Stack
Frontend: React (Vite), Axios, CSS3 (Glassmorphism & Flexbox/Grid)

Backend: Java, Spring Boot, Spring Data JPA, Hibernate

Database: MySQL

Tools: Maven, VS Code, IntelliJ IDEA

🏗 Database Configuration
The project uses MySQL for persistent storage. Use the following commands to set up your environment:

SQL
-- Create the database
CREATE DATABASE todo_db;

-- Switch to the database
USE todo_db;

-- View all tasks (once the app is running)
SELECT * FROM tasks;
Note: Ensure your src/main/resources/application.properties in Spring Boot is updated with your MySQL username and password.

🚀 Getting Started
1. Backend (Spring Boot)
Navigate to the backend folder.

Ensure you have Maven installed.

Run the application:

Bash
mvn spring-boot:run
The server will start at http://localhost:8080.

2. Frontend (React)
Navigate to the frontend folder.

Install dependencies:

Bash
npm install
Start the development server:

Bash
npm run dev
Open your browser at http://localhost:5173.

✨ Features
Dual-Pane Dashboard: A sticky creation sidebar with a scrollable task feed.

Recruiter-Grade UI: Professional Glassmorphism design with custom scrollbars and responsive layouts.

RESTful API: Clean separation of concerns between frontend and backend.

Dynamic Status Badges: Visual indicators for pending and completed tasks.

CORS Enabled: Fully configured to allow secure cross-origin communication between the Vite dev server and Spring Boot.
