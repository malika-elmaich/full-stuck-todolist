# Quick Start Guide

## Setup Instructions

### 1. Install Dependencies
```bash
npm install
```

### 2. Configure Environment Variables
```bash
# Copy the template
cp .env.example .env

# Edit .env with your settings:
NODE_ENV=development
PORT=5000
MONGODB_URI=mongodb://localhost:27017/todolist
JWT_SECRET=your_secret_key_change_in_production
CORS_ORIGIN=http://localhost:5173
```

### 3. Start MongoDB
```bash
# On Windows:
mongod

# Or use MongoDB Atlas - just update MONGODB_URI in .env
```

### 4. Run Development Server
```bash
npm run dev
```

Server will start at: **http://localhost:5000**

## Test the API

### 1. Health Check
```bash
curl http://localhost:5000/api/health
```

### 2. Create a Todo
```bash
curl -X POST http://localhost:5000/api/examples \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Learn Node.js",
    "description": "Master Express and MongoDB",
    "priority": "high",
    "tags": ["learning", "backend"]
  }'
```

### 3. Get All Todos
```bash
curl http://localhost:5000/api/examples
```

### 4. Get Statistics
```bash
curl http://localhost:5000/api/examples/stats/overview
```

## File Structure Overview

```
server/
├── index.js                          # Express app entry point
├── package.json                      # Dependencies
├── .env.example                      # Environment template
├── .gitignore                        # Git ignore rules
├── README.md                         # Full documentation
├── src/
│   ├── config/database.js            # MongoDB connection
│   ├── models/Example.js             # Todo schema & model
│   ├── controllers/exampleController.js  # CRUD logic
│   ├── routes/exampleRoutes.js       # API routes
│   ├── middleware/
│   │   ├── errorHandler.js           # Error handling
│   │   └── auth.js                   # JWT authentication
│   └── utils/helpers.js              # Utility functions
```

## MongoDB Connections

### Local MongoDB
```
MONGODB_URI=mongodb://localhost:27017/todolist
```

### MongoDB Atlas (Cloud)
```
MONGODB_URI=mongodb+srv://username:password@cluster0.mongodb.net/todolist?retryWrites=true&w=majority
```

## Available Scripts

```bash
npm run dev      # Run with nodemon (auto-reload)
npm start        # Run production server
npm test         # Run tests
```

## API Endpoints Summary

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/health` | Health check |
| POST | `/api/examples` | Create todo |
| GET | `/api/examples` | Get all todos |
| GET | `/api/examples/stats/overview` | Get statistics |
| GET | `/api/examples/:id` | Get todo by ID |
| PUT | `/api/examples/:id` | Update todo |
| PATCH | `/api/examples/:id/complete` | Mark as completed |
| DELETE | `/api/examples/:id` | Delete todo |
| DELETE | `/api/examples/cleanup/completed` | Delete all completed |

## Common Issues & Solutions

### MongoDB Connection Error
- Ensure MongoDB is running: `mongod`
- Check MONGODB_URI in .env
- For Atlas, check IP whitelist

### Port Already in Use
- Change PORT in .env or run: `PORT=3001 npm run dev`

### CORS Errors
- Update CORS_ORIGIN in .env to match your frontend

### Module Import Errors
- Ensure package.json has `"type": "module"`
- Clear node_modules: `rm -r node_modules && npm install`

## Next Steps

1. ✅ Install dependencies: `npm install`
2. ✅ Configure `.env` file
3. ✅ Start MongoDB
4. ✅ Run server: `npm run dev`
5. ✅ Test endpoints with curl or Postman
6. ✅ Connect from frontend (http://localhost:5173)

## Additional Features to Add

- User authentication & authorization
- Password hashing & verification
- Email verification
- Rate limiting
- Request logging
- Database seeding
- Unit & integration tests
- API documentation (Swagger)
- Caching (Redis)
- File uploads
- Real-time updates (Socket.io)

## Documentation

See `README.md` for complete API documentation and advanced features.

---

**Ready to build! 🚀**
