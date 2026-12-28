# Student Management API

## Server

The Express server is implemented in `backend/server.js`.

### Features

- Creates an Express application.
- Parses incoming JSON request bodies.
- Mounts student routes under `/students`.
- Starts on port `3000`.
- Returns `"Server running successfully"` for requests that do not match a route.

### Run the Server

```bash
cd backend
node server.js
```

The server is available at `http://localhost:3000`.
