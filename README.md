# Student Management API

## Server

The Express server is implemented in `backend/server.js`.

### Features

- Creates an Express application.
- Parses incoming JSON request bodies.
- Mounts student routes under `/students`.
- Starts on port `3000`.
- Returns `"Server running successfully"` for requests that do not match a route.

### Database

The server connects to the SQLite database at `backend/database/studentDetails.db`
when it starts. It creates the `student_details` table if it does not already
exist, with these columns:

| Column | Type | Details |
| --- | --- | --- |
| `student_id` | INTEGER | Auto-incrementing primary key |
| `name` | VARCHAR(100) | Student name |
| `course` | VARCHAR(50) | Student course |

The database connection is attached to each request as `req.db` for use by the
student routes. If database initialization fails, the server logs the error and
exits.

### Run the Server

```bash
cd backend
node server.js
```

The server is available at `http://localhost:3000`.
