# Portfolio Backend

A standalone REST API built with Express and MongoDB that manages projects, services and contacts, with JWT authentication, owner based authorization and an admin role.

> **Status:** not currently deployed. Run it locally with the steps below.

## What it does
- **CRUD** for projects, services and contacts, stored in MongoDB.
- **Sign up and sign in.** Sign in returns a JWT (HS512, expires after 20 minutes). Send it as `Authorization: Bearer <token>`.
- **Protected writes.** Creating, updating or deleting a project, service or contact requires a valid JWT. Only the user who created an item can update or delete it.
- **Admin role.** New users start as non admins, and an existing admin can promote another user.
- **Password security.** PBKDF2 (SHA-512, 10,000 iterations) with a random salt per user. The hash and salt are never returned in responses.

## Tech stack
Node.js, Express 5, MongoDB with Mongoose, jsonwebtoken, express-jwt, dotenv, cors, morgan.

## Endpoints
| Method | Path | Access | Body |
|---|---|---|---|
| POST | `/api/auth/signin` | public | `email`, `password` |
| POST | `/api/users` | public (sign up) | `firstName`, `lastName`, `email`, `username`, `password` (6+ chars) |
| GET | `/api/users` | public | |
| GET, PUT, DELETE | `/api/users/:id` | JWT, own account only | |
| PUT | `/api/users/setadmin/:userID` | JWT, admin only | |
| GET | `/api/projects`, `/api/projects/:id` | public | |
| POST | `/api/projects` | JWT | `title`, `description` |
| PUT, DELETE | `/api/projects/:id` | JWT, owner only | |
| GET | `/api/services`, `/api/services/:id` | public | |
| POST | `/api/services` | JWT | `title`, `description` |
| PUT, DELETE | `/api/services/:id` | JWT, owner only | |
| GET | `/api/contacts` | public | |
| GET, PUT, DELETE | `/api/contacts/:id` | JWT, owner only | |
| POST | `/api/contacts` | JWT | `firstName`, `lastName`, `email` |

## Run locally
Requires Node.js 18 or newer and a MongoDB database (local, or a free MongoDB Atlas cluster).

```bash
git clone https://github.com/Unseen-chimney/Portfolio-Backend.git
cd Portfolio-Backend
npm install
```

Create a `.env` file in the project root (example values only, never commit real ones):
```env
ATLASDB=mongodb://127.0.0.1:27017/portfolio
SECRETKEY=replace-with-a-long-random-string
```
Generate a secret with `node -e "console.log(require('crypto').randomBytes(48).toString('hex'))"`.

```bash
npm run dev        # with auto restart (nodemon), or: npm start
```
The API listens on http://localhost:3000 (the port is set in `server.js`).

### Try it
```bash
# sign up
curl -X POST http://localhost:3000/api/users -H "Content-Type: application/json" \
  -d '{"firstName":"Ada","lastName":"Lovelace","email":"ada@example.com","username":"ada","password":"changeme123"}'

# sign in and keep the token
TOKEN=$(curl -s -X POST http://localhost:3000/api/auth/signin -H "Content-Type: application/json" \
  -d '{"email":"ada@example.com","password":"changeme123"}' | node -pe 'JSON.parse(require("fs").readFileSync(0)).token')

# create a project as that user
curl -X POST http://localhost:3000/api/projects -H "Authorization: Bearer $TOKEN" \
  -H "Content-Type: application/json" -d '{"title":"Demo","description":"Created through the API"}'
```
To create the first admin, set `admin: true` on a user directly in MongoDB. That admin can then promote others with `/api/users/setadmin/:userID`.

## Notes
- `GET /api/contacts` and `GET /api/users` are public, so anyone can list contacts and users. Password hashes and salts are excluded.
- The sign in handler and token middleware log request bodies and headers to the console, which is fine locally but should be removed before deploying.
- There are no automated tests yet.

## What I built
I built this API on my own: the models, controllers and routers, JWT sign in, ownership and admin checks, and password hashing.
