# syncup-assessment# SyncUp Assessment

A realtime coaching feed platform built using Next.js, Node.js, PostgreSQL, Redis, and Socket.IO.

---

## Tech Stack

### Frontend
- Next.js
- Tailwind CSS
- Axios
- Socket.IO Client

### Backend
- Node.js
- Express.js
- PostgreSQL
- Redis
- Socket.IO

---

## Features

- Realtime feed updates using Socket.IO
- Feed creation from admin panel
- PostgreSQL database persistence
- Redis caching support
- Pagination using limit + offset
- Automatic cache invalidation
- Duplicate socket prevention
- Socket reconnect handling
- Loading and error handling
- Responsive modern UI using Tailwind CSS

---

## Project Structure

### Backend

backend/
├── src/
│ ├── config/
│ ├── feed/
│ │ ├── controllers/
│ │ ├── models/
│ │ └── routes/
│ ├── sockets/
│ └── server.js


### Frontend

frontend/
├── src/
│ ├── app/
│ │ ├── admin/
│ │ └── page.js
│ ├── api/
│ └── sockets/


---

## Backend Setup

### Install dependencies

```bash
cd backend
npm install
```

### Configure Environment Variables

Create a `.env` file inside backend:

```env
PORT=5000

DB_HOST=localhost
DB_PORT=5432
DB_USER=postgres
DB_PASSWORD=your_password
DB_NAME=syncup_feed

REDIS_URL=redis://localhost:6379
```

### Start Backend

```bash
npm run dev
```

---

## Frontend Setup

### Install dependencies

```bash
cd frontend
npm install
```

### Start Frontend

```bash
npm run dev
```

---

## API Endpoints

### Get Feeds

```http
GET /feed?limit=5&offset=0
```

### Create Feed

```http
POST /feed
```

Body:

```json
{
  "message": "Realtime backend working"
}
```

---

## Redis Docker Setup

Run Redis container:

```bash
docker run -d \
  --name redis \
  -p 6379:6379 \
  --restart unless-stopped \
  redis
```

---

## Realtime Functionality

- New feeds instantly appear without page refresh
- Socket.IO broadcasts new feed events to all connected clients
- Redis cache updates automatically after feed creation

---

## Author

Shridhar Ashok Kumar