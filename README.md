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

![Register endpoint screenshot](screenshots/01-register.png)

### 2. Login (`POST /api/login`)

![Login endpoint screenshot](screenshots/02-login.png)

### 3. Create Komik (`POST /api/komik`)

![Create comic endpoint screenshot](screenshots/03-create-komik.png)

### 4. Get All Komik (`GET /api/komik`)

![Get all comics endpoint screenshot](screenshots/04-get-all-komik.png)

### 5. Get Komik by ID (`GET /api/komik/:id`)

![Get comic by ID endpoint screenshot](screenshots/05-get-komik-by-id.png)

### 6. Update Komik (`PUT /api/komik/:id`)

![Update comic endpoint screenshot](screenshots/06-update-komik.png)

### 7. Delete Komik (`DELETE /api/komik/:id`)

![Delete comic endpoint screenshot](screenshots/07-delete-komik.png)
