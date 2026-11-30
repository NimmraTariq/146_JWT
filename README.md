# Komik REST API (Express + Sequelize + PostgreSQL + JWT)

A REST API for managing comic books (`Komik`) with user registration and login. Passwords are hashed with bcrypt, and JWT Bearer tokens protect comic creation, updates, and deletion.

## Project Structure

```text
.
├── config/
│   ├── config.js                  # Sequelize configuration from environment variables
│   ├── db.js                      # PostgreSQL connection
│   └── jwt.js                     # JWT secret and expiration settings
├── controllers/
│   ├── komikController.js         # Comic CRUD handlers
│   └── userController.js          # Registration and login handlers
├── middleware/
│   └── authMiddleware.js          # Bearer token verification
├── migrations/
│   └── 20240101000000-create-users-and-comics.js
├── models/
│   ├── index.js                   # Sequelize model exports
│   ├── komik.js                   # Comic model
│   └── user.js                    # User model
├── routes/
│   └── api.js                     # Public and protected API routes
├── tests/                         # API, authentication, and input tests
├── utils/
│   └── komikInput.js              # Comic request input validation
├── .env.example                   # Environment variable template
├── .sequelizerc                   # Sequelize CLI configuration
├── app.js                         # Express app and middleware setup
├── index.js                       # Server entry point
└── package.json
```

## Setup & Installation

1. Install dependencies:

   ```bash
   npm install
   ```

2. Create a PostgreSQL database. The default database name is `jwt_comic`.

3. Copy `.env.example` to `.env` and set your database credentials and JWT secret:

   ```env
   PORT=3000
   DB_HOST=localhost
   DB_PORT=5432
   DB_NAME=jwt_comic
   DB_USER=postgres
   DB_PASSWORD=your_database_password
   JWT_SECRET=replace_with_a_long_random_secret
   JWT_EXPIRES_IN=1d
   ```

4. Start the server:

   ```bash
   npm start
   ```

The start script runs database migrations before launching the API at `http://localhost:3000`. For development with automatic restarts, use `npm run dev`.

## API Endpoints

| Method | Endpoint | Access | Description |
| --- | --- | --- | --- |
| `POST` | `/api/register` | Public | Register a user |
| `POST` | `/api/login` | Public | Authenticate and receive a JWT |
| `GET` | `/api/komik` | Public | Retrieve all comics |
| `GET` | `/api/komik/:id` | Public | Retrieve a comic by ID |
| `POST` | `/api/komik` | Protected (Bearer Token) | Create a comic |
| `PUT` | `/api/komik/:id` | Protected (Bearer Token) | Update a comic |
| `DELETE` | `/api/komik/:id` | Protected (Bearer Token) | Delete a comic |

Protected requests must include the token returned by login:

```http
Authorization: Bearer <token>
```

Comic requests require `title`, `description`, and `author` string fields.

## Running Tests

Run the automated test suite with:

```bash
npm test
```

## Postman Testing Screenshots

Add each screenshot under `screenshots/` using the matching filename below.

### 1. Register (`POST /api/register`)

<img width="1440" height="900" alt="1 · POST api register@1x" src="https://github.com/user-attachments/assets/3dd55994-70ef-4719-ac04-d71067237aca" />

### 2. Login (`POST /api/login`)

<img width="1440" height="900" alt="2 · POST api login@1x" src="https://github.com/user-attachments/assets/50cbee4d-3a09-4597-9805-cd904f3f1ee3" />

### 3. Create Komik (`POST /api/komik`)

<img width="1440" height="900" alt="3 · POST api komik@1x" src="https://github.com/user-attachments/assets/2c5fefe6-6908-413e-8ebe-a0846b3ea935" />

### 4. Get All Komik (`GET /api/komik`)

<img width="1440" height="900" alt="4 · GET api komik@1x" src="https://github.com/user-attachments/assets/5456009e-85d8-49b7-8f87-ae9aaaf59cf0" />

### 5. Get Komik by ID (`GET /api/komik/:id`)

<img width="1440" height="900" alt="5 · GET api komik 7@1x" src="https://github.com/user-attachments/assets/e8773f49-97ae-4dfe-a828-629c6a5faf79" />

### 6. Update Komik (`PUT /api/komik/:id`)

<img width="1440" height="900" alt="6 · PUT api komik 7@1x" src="https://github.com/user-attachments/assets/65eaccb5-3b3a-4363-a1d5-4a786be44ad6" />

### 7. Delete Komik (`DELETE /api/komik/:id`)

<img width="1440" height="900" alt="7 · DELETE api komik 7@1x" src="https://github.com/user-attachments/assets/cc934657-4f80-4f93-9290-a469e3e90c98" />
