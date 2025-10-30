# Portfolio-Backend (Express-Js-Lessons)

A small Express.js backend used as lessons/examples for building REST APIs. This project provides simple controllers, models and routers for common resources such as contacts, users, projects and services.

## What's inside

- Lightweight Express server (entry: `server.js`).
- Folder structure that separates `controllers`, `models`, and `routers` under `app/`.
- Example resources: `contacts`, `users`, `projects`, `services`.

## Tech stack

- Node.js
- Express
- Plain JavaScript (CommonJS modules)

## Repository structure

```
.
├─ server.js                # Application entrypoint
├─ package.json
├─ config/
│  └─ db.js                 # DB connection helper (if used)
└─ app/
	 ├─ controllers/          # Request handlers
	 │  ├─ contacts.js
	 │  ├─ projects.js
	 │  │  ...
	 ├─ models/               # Data models or in-memory data
	 └─ routers/              # Route definitions mounted by index router
```

## Installation

Recommended: use the Node version specified by the project (if any). On macOS with zsh:

```bash
# install dependencies
npm install

# start the server
npm start    # or: node server.js
```

If you prefer development autoreload, install `nodemon` globally and run:

```bash
npx nodemon server.js
```

## Configuration

If the project requires a database or environment variables, add a `.env` file in the project root and supply the necessary values. Typical variables:

- PORT - port to run the server on (default 3000)
- DB_URL or similar - database connection string

This repo includes a `config/db.js` file for DB setup — inspect it and create environment variables accordingly.

## Running the server

By default the server listens on `process.env.PORT || 3000`. After starting, open http://localhost:3000/ (or the printed URL) to hit the index route.

## API overview

Routes are defined in `app/routers`. Typical route base paths in this project are:

- GET/POST/PUT/DELETE /api/contacts
- GET/POST/PUT/DELETE /api/users
- GET/POST/PUT/DELETE /api/projects
- GET/POST/PUT/DELETE /api/services

Check `app/routers/*.js` to see exact paths. Example simple requests:

Fetch all contacts:

```bash
curl -i http://localhost:3000/api/contacts
```

Create a contact (JSON):

```bash
curl -X POST http://localhost:3000/api/contacts \
	-H "Content-Type: application/json" \
	-d '{"name":"Jane Doe","email":"jane@example.com"}'
```

Adjust the base path if your `app/routers/index.js` mounts routes differently.

## Development notes

- Controllers live in `app/controllers` and contain the request handlers.
- Models in `app/models` are small utilities / data-access layers used by the controllers.
- Routers in `app/routers` wire routes to controllers and are mounted by the application.
- Keep controllers focused on request/response — move business logic to services or models if growing.

Edge cases and recommendations:

- Validate incoming JSON and return proper 4xx responses for invalid input.
- Add error-handling middleware to centralize responses for unexpected errors.
- Add tests (e.g., with Jest or Mocha) for controllers and model logic.

## Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feat/some-change`
3. Make changes and add tests
4. Open a pull request describing the change

Keep changes small and focused. If you add new environment variables, update this README.

## License

This repository includes a `LICENSE` file in the project root. Review it for license details.

---
If you'd like, I can also:

- Add example environment variable names into a `.env.example` file,
- Generate a Postman collection or OpenAPI spec from the routers,
- Add sample tests and a `npm test` script.

Tell me which of those you'd like next.
