# Aiesha's To-Do List API

A production-ready REST API for a collaborative To-Do List application, built with **Node.js**, **Express.js**, and **MongoDB (Mongoose)**. It supports full CRUD operations, request validation, query-parameter filtering, proper HTTP status codes, and a central error-handling layer.

## Tech Stack

| Layer     | Technology                |
| --------- | ------------------------- |
| Runtime   | Node.js (v20.19+)         |
| Framework | Express.js                |
| Database  | MongoDB (local or cloud)  |
| ODM       | Mongoose                  |
| Config    | dotenv (.env)             |
| Testing   | Postman collection        |

## Features

- ✅ **Task Data Model** – `title` (required, trimmed, max 100 chars), `description` (optional), `isCompleted` (default `false`), `dueDate` (optional), automatic `createdAt` / `updatedAt` timestamps, and an auto-generated unique `_id` (ObjectId).
- ✅ **CREATE** – `POST /api/tasks` returns `201 Created`, or `400 Bad Request` when validation fails.
- ✅ **READ ALL** – `GET /api/tasks` returns `200 OK` with a direct JSON array (not wrapped in an object); optional filtering via `?completed=true` / `?completed=false` (any other value returns `400 Bad Request`).
- ✅ **READ ONE** – `GET /api/tasks/:id` returns `200 OK`, or `404 Not Found` for a missing id.
- ✅ **UPDATE** – `PATCH /api/tasks/:id` returns `200 OK` with the fully updated object, `404 Not Found` for a missing id, or `400 Bad Request` for invalid input.
- ✅ **DELETE** – `DELETE /api/tasks/:id` returns `200 OK`, or `404 Not Found` for a missing id.
- ✅ **Global middleware** – `express.json()` body parsing, a 404 handler, and a global error handler that returns clean `500` messages instead of leaking stack traces.

## Project Structure

```
Aieshas-Todo-API/
├── server.js                     # Entry point: env, DB connection, server start
├── package.json
├── .env.example                  # Template for environment variables
├── .gitignore
├── README.md
├── postman/
│   └── Aieshas-Todo-API.postman_collection.json   # Importable Postman collection
└── src/
    ├── app.js                    # Express app + global middleware setup
    ├── config/
    │   └── db.js                 # MongoDB connection
    ├── models/
    │   └── Task.js               # Mongoose schema + model
    ├── controllers/
    │   └── taskController.js     # Endpoint logic (validation + status codes)
    ├── routes/
    │   └── taskRoutes.js         # HTTP method -> controller mapping
    └── middleware/
        ├── errorHandler.js       # Global error handler (400/404/500 mapping)
        └── notFound.js           # 404 for unknown routes
```

## API Endpoints

| Method | Endpoint                        | Description                              | Success    | Errors            |
| ------ | ------------------------------- | ---------------------------------------- | ---------- | ----------------- |
| POST   | `/api/tasks`                    | Create a new task                        | `201`      | `400`             |
| GET    | `/api/tasks`                    | Get all tasks (direct JSON array)        | `200`      | —                 |
| GET    | `/api/tasks?completed=true`     | Get only completed tasks                 | `200`      | `400`             |
| GET    | `/api/tasks?completed=false`    | Get only incomplete tasks                | `200`      | `400`             |
| GET    | `/api/tasks/:id`                | Get a single task                        | `200`      | `400`, `404`      |
| PATCH  | `/api/tasks/:id`                | Update a task (partial update)           | `200`      | `400`, `404`      |
| DELETE | `/api/tasks/:id`                | Delete a task                            | `200`      | `400`, `404`      |

### Sample Tasks

These are the sample tasks used in the Postman collection and this README:

| Title                                | Due date            |
| ------------------------------------ | ------------------- |
| Buy skincare products                | 2026-12-15 18:00    |
| Plan a birthday outfit               | 2026-12-18 10:00    |
| Organize makeup collection           | 2026-12-20 12:00    |
| Prepare Writing Center presentation  | 2026-12-17 09:00    |
| Go shopping with friends             | 2026-12-21 14:00    |

### Request / Response Examples

**POST /api/tasks**

```json
// Request body
{
  "title": "Buy skincare products",
  "description": "Restock sunscreen, moisturizer and lip balm before the semester break",
  "dueDate": "2026-12-15T18:00:00.000Z"
}
```

```json
// 201 Created response
{
  "success": true,
  "message": "Task created successfully",
  "data": {
    "_id": "675a1b2c3d4e5f6a7b8c9d0e",
    "id": "675a1b2c3d4e5f6a7b8c9d0e",
    "title": "Buy skincare products",
    "description": "Restock sunscreen, moisturizer and lip balm before the semester break",
    "isCompleted": false,
    "dueDate": "2026-12-15T18:00:00.000Z",
    "createdAt": "2026-12-12T10:00:00.000Z",
    "updatedAt": "2026-12-12T10:00:00.000Z"
  }
}
```

**GET /api/tasks**

```json
// 200 OK response - a direct JSON array (filtered with ?completed=true / ?completed=false)
[
  {
    "_id": "675a1b2c3d4e5f6a7b8c9d0e",
    "id": "675a1b2c3d4e5f6a7b8c9d0e",
    "title": "Buy skincare products",
    "description": "Restock sunscreen, moisturizer and lip balm before the semester break",
    "isCompleted": true,
    "dueDate": "2026-12-15T18:00:00.000Z",
    "createdAt": "2026-12-12T10:00:00.000Z",
    "updatedAt": "2026-12-12T11:30:00.000Z"
  }
]
```

**GET /api/tasks?completed=maybe** (invalid filter value)

```json
// 400 Bad Request response
{
  "success": false,
  "message": "Invalid 'completed' query parameter. Only 'true' or 'false' is allowed."
}
```

**GET /api/tasks/507f1f77bcf86cd799439011** (id does not exist)

```json
// 404 Not Found response
{
  "success": false,
  "message": "Task with id \"507f1f77bcf86cd799439011\" was not found"
}
```

## Environment Variables

Create a `.env` file (copy from `.env.example`):

| Variable      | Description                                | Example value                            |
| ------------- | ------------------------------------------ | ---------------------------------------- |
| `PORT`        | Port the server listens on                 | `5001`                                   |
| `MONGODB_URI` | MongoDB connection string                  | `mongodb://127.0.0.1:27018/aieshas_todo` |

For **MongoDB Atlas** (cloud), simply replace `MONGODB_URI` with your cluster connection string, e.g.:

```
MONGODB_URI=mongodb+srv://<username>:<password>@cluster0.xxxxx.mongodb.net/aieshas_todo
```

## Database Setup Proof

This section shows exactly how the local MongoDB instance was set up and connected for this project, step by step.

### Step 1 – Install / start MongoDB locally

**Option A: Native installation (Linux/macOS)**

```bash
# Arch Linux
sudo pacman -S --needed git base-devel
yay -S mongodb-bin
sudo systemctl enable --now mongodb

# Ubuntu / Debian (official repo: https://www.mongodb.com/docs/manual/tutorial/install-mongodb-on-ubuntu/)
sudo systemctl enable --now mongod

# macOS (Homebrew)
brew tap mongodb/brew
brew install mongodb-community
brew services start mongodb-community
```

**Option B: Container (Docker or Podman) — used for this project**

```bash
# Persistent volume so data survives container restarts
podman volume create aieshas-mongodb-data

# Run MongoDB on port 27018 with the volume mounted at /data/db
podman run -d --name aieshas-mongodb \
  -p 27018:27017 \
  -v aieshas-mongodb-data:/data/db \
  docker.io/library/mongo:8.0

# (Docker equivalent: replace "podman" with "docker")
```

**Option C: MongoDB Atlas (cloud)** – create a free cluster, get the connection string, and paste it into `MONGODB_URI` in `.env`. No local installation needed.

### Step 2 – Configure environment variables

```bash
cd Aieshas-Todo-API
cp .env.example .env        # then edit if needed
```

Default `.env`:

```
PORT=5001
MONGODB_URI=mongodb://127.0.0.1:27018/aieshas_todo
```

### Step 3 – Verify the connection

The server logs a confirmation line on startup when the database connection succeeds:

```
$ npm run dev

MongoDB connected: 127.0.0.1:27018 (database: aieshas_todo)
Server running in development mode on http://localhost:5001
```

You can also confirm the data lives in MongoDB directly:

```bash
# Inside the container (Option B setup above)
podman exec -it aieshas-mongodb mongosh

> show dbs
admin          100.00 KiB
aieshas_todo    72.00 KiB
> use aieshas_todo
> db.tasks.find().pretty()
```

### Step 4 – Persistence check

1. Create a few tasks via `POST /api/tasks`.
2. Stop the server (`Ctrl+C`) and start it again (`npm run dev`).
3. `GET /api/tasks` still returns the same tasks — the data lives in MongoDB, not in server memory.
4. Restarting the MongoDB container also keeps the data, because it is stored in the `aieshas-mongodb-data` volume.

## How to Run the Project

```bash
# 1. Install dependencies
npm install

# 2. Configure environment variables
cp .env.example .env

# 3. Make sure MongoDB is running (see "Database Setup Proof")

# 4. Start the server
npm run dev        # auto-restarts on file changes
# or
npm start
```

The API will be available at `http://localhost:5001`.

## Testing with Postman

1. Open Postman and click **Import**.
2. Select `postman/Aieshas-Todo-API.postman_collection.json`.
3. Run **"1. CREATE → Create a task"** first — its test script automatically saves the new task's id into the collection variable `{{taskId}}`.
4. All `GET one`, `PATCH`, and `DELETE` requests then use `{{taskId}}` automatically.
5. The collection also contains ready-made requests for filtering (`?completed=true/false`) and every error case (missing title, id not found, invalid id format, malformed JSON, unknown route).

## Quick curl Commands

```bash
# Create
curl -X POST http://localhost:5001/api/tasks \
  -H "Content-Type: application/json" \
  -d '{"title":"Buy skincare products","description":"Restock sunscreen, moisturizer and lip balm"}'

# Read all
curl http://localhost:5001/api/tasks

# Filter completed only
curl "http://localhost:5001/api/tasks?completed=true"

# Read one
curl http://localhost:5001/api/tasks/<TASK_ID>

# Update (mark completed)
curl -X PATCH http://localhost:5001/api/tasks/<TASK_ID> \
  -H "Content-Type: application/json" \
  -d '{"isCompleted":true}'

# Delete
curl -X DELETE http://localhost:5001/api/tasks/<TASK_ID>
```

## License

MIT — free to use for the college assignment and beyond.
