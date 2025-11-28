<!-- .github/copilot-instructions.md: Guidance for AI coding agents working on this repo -->
# Auth-microservice — Copilot instructions

Purpose: Give AI agents concise, actionable context so they can make minimal, correct edits.

- **Repository entry:** `index.js` (CommonJS). `package.json` is authoritative for scripts and deps.
- **Run (dev):** `npm install` then `npm start` (runs `nodemon index.js`).

**Big picture**
- Small Express-based authentication microservice exposing ` /api/usuarios` endpoints (see `index.js` + `rutas/`).
- Uses MySQL via `mysql2/promise` with a connection pool in `bd/conexion.js`.
- Swagger docs are generated from JSDoc in `rutas/*.js` (see `swagger.js`).

**Key files / components**
- `index.js`: app bootstrap, global middleware, Swagger mount, and route mounting (`/api/usuarios`).
- `rutas/rutasUsuarios.js`: OpenAPI/JSDoc annotations + route definitions (used by Swagger). Modify these to change API surface.
- `controladores/usuarioControlador.js`: Controllers — glue between routes and `modelos/Usuario.js`.
- `modelos/Usuario.js`: Data-access layer (raw SQL via `db.execute`). Uses async/await and returns plain JS objects.
- `bd/conexion.js`: MySQL pool; reads env vars via `dotenv`.
- `swagger.js`: swagger-jsdoc options and exports `swaggerUi` + `specs`.

**Environment variables** (discoverable in `bd/conexion.js`)
- DB: `DB_HOST`, `DB_PORT`, `DB_USER`, `DB_PASSWORD`, `DB_NAME` are required for the connection pool.
- App port: `PORT` (code defaults to 3000 in `index.js`).
- If you add JWT flows, add `JWT_SECRET` (not currently present).

**Project-specific patterns & conventions**
- CommonJS style: `require(...)` / `module.exports` throughout.
- Models implement database operations as `static async` methods (e.g., `Usuario.obtenerTodos()`). Use `await` when calling them in controllers.
- SQL lives in model methods (no ORM). Be careful to keep queries parameterized (current code uses `?` placeholders and `db.execute`).
- Swagger/OpenAPI docs are embedded in route files (`rutas/*.js`). Update annotations there to reflect API changes.
- `bd/conexion.js` uses a pool and logs connection status on load — avoid duplicating pool creation.

**Immediate gaps & safety notes**
- Password handling: current code stores passwords directly (no `bcrypt` used). If adding auth, add `bcrypt` (or equivalent) and migrate handling in `modelos/Usuario.js` and controller creation flow.
- JWT: `package.json` does not include `jsonwebtoken`. If adding token flows, add `jsonwebtoken` and document `JWT_SECRET` env var in the instructions.
- No tests or CI configured; be conservative with sweeping refactors. Add tests and CI only when requested.

**Developer workflows / commands**
- Install deps: `npm install`.
- Start dev server with autoreload: `npm start` (powered by `nodemon`).
- Open Swagger UI at `http://localhost:3000/api-docs` after server starts (see `index.js`).

**When editing the codebase**
- Change API surface: update `rutas/*.js` (JSDoc) and corresponding controller methods in `controladores/`.
- Change DB logic: edit `modelos/Usuario.js` and reuse the pool from `bd/conexion.js` (do not create another pool).
- Adding dependencies: update `package.json`, run `npm install --save <pkg>` locally, and include updated `package-lock.json` in PRs.

**Examples**
- Add a hashed password on user creation (controller):
  - `const bcrypt = require('bcrypt'); const hash = await bcrypt.hash(plainPassword, 10);` then pass `hash` to `Usuario.crear()`.
- Add JWT issuance in controller after login: require `jsonwebtoken`, sign payload with `process.env.JWT_SECRET`.

If anything here is unclear or you want the instructions to cover additional workflows (migrations, tests, CI), tell me and I will iterate.
