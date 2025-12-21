# Todo List Backend Server

A modern backend server built with **Express.js**, **Node.js**, and **MongoDB**. This project implements a complete REST API with MVC architecture, proper error handling, and authentication middleware.

## Features

✅ **Express.js Framework** - Fast, minimalist web framework  
✅ **MongoDB Integration** - Flexible NoSQL database with Mongoose ODM  
✅ **MVC Architecture** - Clean separation of concerns  
✅ **REST API Endpoints** - Full CRUD operations with filtering and pagination  
✅ **JWT Authentication** - Secure token-based authentication  
✅ **Error Handling** - Comprehensive global error handler  
✅ **Environment Configuration** - Secure .env configuration  
✅ **Middleware Support** - Authentication, error handling, CORS  
✅ **ES6+ Modern Syntax** - Using import/export modules  
✅ **Mongoose Models** - Validation and data modeling  

## Project Structure

```
server/
├── src/
│   ├── config/
│   │   └── database.js           # MongoDB connection configuration
│   ├── models/
│   │   └── Example.js            # Mongoose schema and model
│   ├── controllers/
│   │   └── exampleController.js  # Business logic for API endpoints
│   ├── routes/
│   │   └── exampleRoutes.js      # API route definitions
│   ├── middleware/
│   │   ├── errorHandler.js       # Global error handling middleware
│   │   └── auth.js               # Authentication and JWT middleware
│   └── utils/
│       └── helpers.js            # Utility functions and helpers
├── index.js                       # Main server entry point
├── package.json                   # Dependencies and scripts
├── .env.example                   # Environment variables template
├── .gitignore                     # Git ignore rules
└── README.md                      # This file
```

## Installation

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn
- MongoDB (local or MongoDB Atlas)

### Setup Steps

1. **Clone or navigate to the project**
   ```bash
   cd server
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Configure environment variables**
   ```bash
   # Copy .env.example to .env
   cp .env.example .env
   
   # Edit .env and fill in your configuration
   ```

4. **Environment Variables Setup**
   
   Edit `.env` file with your settings:
   
   ```env
   # Server Configuration
   NODE_ENV=development
   PORT=5000
   SERVER_URL=http://localhost:5000
   
   # MongoDB (choose one)
   # For MongoDB Atlas:
   MONGODB_URI=mongodb+srv://username:password@cluster0.mongodb.net/todolist
   
   # For Local MongoDB:
   # MONGODB_URI=mongodb://localhost:27017/todolist
   
   # JWT Configuration
   JWT_SECRET=your_secret_key_here
   JWT_EXPIRE=7d
   
   # CORS Configuration
   CORS_ORIGIN=http://localhost:5173
   ```

## Running the Server

### Development Mode (with auto-reload)
```bash
npm run dev
```

### Production Mode
```bash
npm start
```

The server will start on `http://localhost:5000` (or your configured PORT).

## API Endpoints

### Health Check
- **GET** `/api/health` - Check if server is running

### Example Endpoints (Todo Items)

#### Create
```bash
POST /api/examples
Content-Type: application/json

{
  "title": "Complete project",
  "description": "Finish the todo app",
  "priority": "high",
  "dueDate": "2024-12-31T23:59:59Z",
  "tags": ["work", "urgent"]
}
```

#### Read
```bash
# Get all examples with filters
GET /api/examples?status=pending&priority=high&page=1&limit=10&search=keyword

# Get specific example
GET /api/examples/:id

# Get statistics
GET /api/examples/stats/overview
```

#### Update
```bash
PUT /api/examples/:id
Content-Type: application/json

{
  "title": "Updated title",
  "status": "in-progress",
  "priority": "medium"
}
```

#### Mark as Completed
```bash
PATCH /api/examples/:id/complete
```

#### Delete
```bash
# Delete specific example
DELETE /api/examples/:id

# Delete all completed examples
DELETE /api/examples/cleanup/completed
```

## Query Parameters

### Filtering
- `status` - Filter by status (pending, in-progress, completed)
- `priority` - Filter by priority (low, medium, high)
- `search` - Search in title, description, and tags

### Pagination
- `page` - Page number (default: 1)
- `limit` - Items per page (default: 10, max: 100)

### Example Request
```bash
GET /api/examples?status=pending&priority=high&page=1&limit=20&search=urgent
```

## Response Format

All responses follow a consistent format:

### Success Response
```json
{
  "status": "success",
  "message": "Operation completed successfully",
  "data": { /* response data */ },
  "pagination": { /* optional pagination info */ }
}
```

### Error Response
```json
{
  "status": "error",
  "message": "Error description",
  "code": "ERROR_CODE"
}
```

## Authentication (Optional)

To use authentication endpoints, add JWT middleware to routes:

```javascript
import { authenticate, authorize, generateToken } from './src/middleware/auth.js';

// Protected route
router.get('/:id', authenticate, getExample);

// Admin only route
router.delete('/:id', authenticate, authorize('admin'), deleteExample);
```

### Generate Token
```javascript
import { generateToken } from './src/middleware/auth.js';

const token = generateToken({
  userId: user._id,
  email: user.email,
  role: user.role
});
```

### Use Token in Requests
```bash
GET /api/examples
Authorization: Bearer your_jwt_token_here
```

## Middleware

### Error Handler
Centralized error handling for all routes:
- Catches Mongoose validation errors
- Handles JWT errors
- Formats custom errors
- Logs errors in development

### Authentication
- JWT-based authentication
- Generate and verify tokens
- Role-based authorization
- Optional authentication support

### CORS
Configured to work with frontend running on `http://localhost:5173` (Vite default).

## Helper Utilities

Available utilities in `src/utils/helpers.js`:

- `hashPassword()` - Hash passwords with bcryptjs
- `comparePassword()` - Verify passwords
- `isValidEmail()` - Validate email format
- `isValidURL()` - Validate URL format
- `sanitizeString()` - Escape and trim strings
- `validatePagination()` - Validate pagination params
- `generateRandomString()` - Generate random strings
- `isValidObjectId()` - Validate MongoDB ObjectIds
- `pickFields()` - Extract specific object fields
- `omitFields()` - Exclude specific object fields
- `dateDifference()` - Calculate days between dates

## Model Schema (Example)

```javascript
{
  _id: ObjectId,
  title: String,              // Required, 3-100 chars
  description: String,        // Optional, max 500 chars
  status: String,             // pending, in-progress, completed
  priority: String,           // low, medium, high
  dueDate: Date,              // Optional, must be future date
  tags: [String],             // Optional array
  completed: Boolean,         // Default false
  completedAt: Date,          // Auto-set when completed
  createdAt: Date,            // Auto-generated
  updatedAt: Date             // Auto-generated
}
```

## Error Codes

| Code | Status | Description |
|------|--------|-------------|
| VALIDATION_ERROR | 400 | Invalid input data |
| CAST_ERROR | 400 | Invalid ID format |
| DUPLICATE_FIELD | 409 | Duplicate field value |
| NOT_FOUND | 404 | Resource not found |
| INVALID_TOKEN | 401 | Invalid JWT token |
| TOKEN_EXPIRED | 401 | JWT token expired |
| FORBIDDEN | 403 | Insufficient permissions |
| INTERNAL_SERVER_ERROR | 500 | Server error |

## Development

### Adding New Routes

1. Create controller in `src/controllers/`
2. Create route file in `src/routes/`
3. Import and use in `index.js`:

```javascript
import newRoutes from './src/routes/newRoutes.js';
app.use('/api/new', newRoutes);
```

### Creating New Models

Create model file in `src/models/` with Mongoose schema:

```javascript
import mongoose from 'mongoose';

const newSchema = new mongoose.Schema({
  // your fields
}, { timestamps: true });

export default mongoose.model('NewModel', newSchema);
```

## Testing API Endpoints

### Using cURL
```bash
# Create
curl -X POST http://localhost:5000/api/examples \
  -H "Content-Type: application/json" \
  -d '{"title":"Test","priority":"high"}'

# Get all
curl http://localhost:5000/api/examples

# Get one
curl http://localhost:5000/api/examples/ID_HERE

# Update
curl -X PUT http://localhost:5000/api/examples/ID_HERE \
  -H "Content-Type: application/json" \
  -d '{"title":"Updated"}'

# Delete
curl -X DELETE http://localhost:5000/api/examples/ID_HERE
```

### Using Postman
1. Import the API endpoints into Postman
2. Set base URL: `http://localhost:5000`
3. Add header: `Content-Type: application/json`
4. Test CRUD operations

## Deployment

### Environment Setup
Before deploying, ensure you have:
- Set `NODE_ENV=production`
- Configured production MongoDB URI
- Set secure JWT_SECRET
- Updated CORS_ORIGIN for production domain

### Deploying to Heroku
```bash
heroku login
heroku create your-app-name
git push heroku main
```

### Deploying to Railway/Render
1. Connect your GitHub repository
2. Set environment variables
3. Deploy with git push

## Troubleshooting

### MongoDB Connection Fails
- Check if MongoDB is running locally: `mongod`
- Verify MongoDB URI in `.env`
- Check MongoDB Atlas IP whitelist
- Ensure correct username and password

### Port Already in Use
```bash
# Change PORT in .env or:
PORT=3001 npm run dev
```

### CORS Errors
Update `CORS_ORIGIN` in `.env` to match your frontend URL:
```env
CORS_ORIGIN=http://localhost:5173
```

### JWT Errors
- Ensure `JWT_SECRET` is set in `.env`
- Check token format in Authorization header: `Bearer token_here`
- Verify token hasn't expired

## Dependencies

- **express** - Web framework
- **mongoose** - MongoDB ODM
- **cors** - Cross-Origin Resource Sharing
- **dotenv** - Environment variables
- **jsonwebtoken** - JWT authentication
- **bcryptjs** - Password hashing
- **validator** - Input validation
- **nodemon** (dev) - Auto-reload during development

## License

ISC

## Contributing

Feel free to fork, submit issues, and create pull requests.

## Support

For issues and questions, please check the error logs and refer to the troubleshooting section above.

---

**Built with ❤️ using Express.js and MongoDB**
