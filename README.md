# Authorization-Based TODO Application

A secure backend TODO application built using **Node.js**, **Express**, **JWT**, and **Supabase**.  
This project supports user authentication, authorization, and user-specific TODO management.

---

## 🚀 Features

- User Signup & Login
- Password hashing using bcrypt
- JWT-based authentication (1 hour expiry)
- Protected routes using authorization middleware
- User-specific TODO CRUD operations
- Secure environment variable handling

---

## 🛠 Tech Stack

- Node.js
- Express.js
- Supabase (PostgreSQL)
- JSON Web Token (JWT)
- bcrypt
- dotenv

---

## 📂 Project Structure

src/
 ├─ config/
 │   └─ supabase.js
 ├─ controllers/
 │   ├─ auth.controller.js
 │   └─ todo.controller.js
 ├─ middleware/
 │   └─ auth.middleware.js
 ├─ routes/
 │   ├─ auth.routes.js
 │   └─ todo.routes.js
 ├─ app.js
 └─ server.js
.env.example
.gitignore
package.json
README.md

---

## ⚙️ Setup Instructions

### 1️⃣ Clone the repository
```bash
git clone <your-github-repo-link>
cd authorization-based-todo-application
2️⃣ Install dependencies
npm intall

3️⃣ Configure environment variables
-Create a .env file in the root directory

4️⃣ Start the server
 -npm run dev

Server will run on:
http://localhost:3000


---

# 📘 2️⃣ API Endpoints Documentation 


```md
## 🔐 Authentication APIs

### Signup
**POST** `/auth/signup`

**Request Body:**
```json
{
  "name": "John",
  "email": "john@gmail.com",
  "password": "password123"
}

Response:
{
  "message": "User registered successfully"
}

###Login

POST /auth/login

Request Body:
{
  "email": "john@gmail.com",
  "password": "password123"
}

Response:
{
  "token": "jwt_token_here"
}

📝 TODO APIs (Protected Routes)
Create Todo

POST /todos

Headers:
Authorization: Bearer <JWT_TOKEN>

Request Body:
{
  "title": "Learn Node.js"
}

Get Todos

GET /todos

Headers:

Authorization: Bearer <JWT_TOKEN>

Update Todo

PUT /todos/:id

Headers:

Authorization: Bearer <JWT_TOKEN>

Request Body:

{
  "title": "Learn Express",
  "completed": true
}
Delete Todo

DELETE /todos/:id

Headers:

Authorization: Bearer <JWT_TOKEN>


---



---

# 🔐 3️⃣ `.env
```env
SUPABASE_URL=your_supabase_project_url
SUPABASE_KEY=your_supabase_service_role_key
JWT_SECRET=your_jwt_secret
PORT=3000
