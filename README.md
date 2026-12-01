# Portfolio Backend

REST API for my portfolio site: Express and MongoDB with JWT authentication, owner based authorization and admin roles.

**Used by:** https://personal-portfolio-rn82.onrender.com (hosted on Render)

## Features
- CRUD resources for **projects, services, contacts and users** under `/api/*`.
- **Sign in** at `POST /api/auth/signin` issues an HS512 JWT that expires after 20 minutes. Protected routes check it with `express-jwt`.
- **Owner based authorization:** only the user who created a project, service or contact can update or delete it.
- **Admin role:** new users start as non admins, and only an existing admin can promote someone with `PUT /api/users/setadmin/:userID`.
- **Password security:** PBKDF2 (SHA-512, 10,000 iterations) with a random salt, and the hash and salt are removed from JSON responses.
- Request logging (morgan), CORS, and a JSON error handler.

## Tech stack
Node.js, Express 5, MongoDB with Mongoose, express-jwt, jsonwebtoken, dotenv, morgan, cors.

## Setup
```bash
npm install
# create .env with:
#   ATLASDB=<your MongoDB connection string>
#   SECRETKEY=<any long random string>
npm run dev        # nodemon, or: npm start
```
The server listens on http://localhost:3000.

| Resource | Public | Requires sign in |
|---|---|---|
| `/api/projects`, `/api/services` | GET list, GET by id | POST; PUT, DELETE (owner only) |
| `/api/contacts` | GET list | POST; GET by id, PUT, DELETE (owner only) |
| `/api/users` | GET list, POST (sign up) | GET, PUT, DELETE by id (self); PUT `/setadmin/:userID` (admin) |
| `/api/auth/signin` | POST | |

## What I built
I built this API on my own: the models, controllers and routers, JWT sign in, ownership and admin checks, password hashing, and the Render deployment.
