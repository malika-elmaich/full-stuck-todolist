# Backend Server - Quick Reference Card

## 🚀 Getting Started (3 Commands)
```bash
npm install              # Install dependencies
cp .env.example .env    # Create config file
npm run dev             # Start server
```

## 📁 Complete File Structure
```
server/
├── index.js                  # Express app (80 lines)
├── package.json              # Dependencies & scripts
├── .env.example              # Config template
├── .gitignore                # Git ignore rules
├── README.md                 # Full documentation
├── SETUP.md                  # Quick start
├── API_SUMMARY.md            # Project summary
│
└── src/
    ├── config/
    │   └── database.js       # MongoDB connection (60 lines)
    │
    ├── models/
    │   └── Example.js        # Todo schema (200+ lines)
    │
    ├── controllers/
    │   └── exampleController.js  # CRUD logic (300+ lines)
    │
    ├── routes/
    │   └── exampleRoutes.js  # API endpoints (50 lines)
    │
    ├── middleware/
    │   ├── errorHandler.js   # Error handling (60+ lines)
    │   └── auth.js           # JWT & Auth (80+ lines)
    │
    └── utils/
        └── helpers.js        # Utility functions (200+ lines)
```

## 🔌 API Endpoints (8 Total)

| Method | Route | Function |
|--------|-------|----------|
| GET | `/api/health` | Check server |
| POST | `/api/examples` | Create todo |
| GET | `/api/examples` | Get all (paginated) |
| GET | `/api/examples/stats/overview` | Statistics |
| GET | `/api/examples/:id` | Get one |
| PUT | `/api/examples/:id` | Update |
| PATCH | `/api/examples/:id/complete` | Mark done |
| DELETE | `/api/examples/:id` | Delete |
| DELETE | `/api/examples/cleanup/completed` | Delete all done |

## 📊 Query Parameters
```
GET /api/examples?status=pending&priority=high&page=1&limit=10&search=keyword
```
- `status`: pending, in-progress, completed
- `priority`: low, medium, high
- `page`: Page number (default: 1)
- `limit`: Items per page (default: 10)
- `search`: Search in title/description

## 🔑 Environment Variables
```env
NODE_ENV=development
PORT=5000
MONGODB_URI=mongodb://localhost:27017/todolist
JWT_SECRET=your_secret_key
JWT_EXPIRE=7d
CORS_ORIGIN=http://localhost:5173
```

## 📦 Dependencies (7 Total)
```
express@4.18.2
mongoose@8.0.3
cors@2.8.5
dotenv@16.3.1
jsonwebtoken@9.1.2
bcryptjs@2.4.3
validator@13.11.0
nodemon@3.0.2 (dev)
```

## ⚙️ NPM Scripts
```bash
npm run dev       # Start with auto-reload
npm start         # Start production
npm test          # Run tests
```

## 🗂️ MongoDB Connection
```javascript
// Local
MONGODB_URI=mongodb://localhost:27017/todolist

// Atlas (Cloud)
MONGODB_URI=mongodb+srv://user:pass@cluster.mongodb.net/todolist
```

## 📝 Request Examples

### Create Todo
```bash
curl -X POST http://localhost:5000/api/examples \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Learn Node.js",
    "priority": "high",
    "tags": ["learning"]
  }'
```

### Get All with Filters
```bash
curl "http://localhost:5000/api/examples?status=pending&priority=high&page=1&limit=10"
```

### Update Todo
```bash
curl -X PUT http://localhost:5000/api/examples/ID \
  -H "Content-Type: application/json" \
  -d '{"status": "completed"}'
```

### Mark Completed
```bash
curl -X PATCH http://localhost:5000/api/examples/ID/complete
```

### Delete Todo
```bash
curl -X DELETE http://localhost:5000/api/examples/ID
```

## 🛡️ Authentication (Optional)

### Generate Token
```javascript
import { generateToken } from './src/middleware/auth.js';
const token = generateToken({ userId: '123', role: 'user' });
```

### Use Token
```bash
curl -H "Authorization: Bearer TOKEN_HERE" http://localhost:5000/api/examples
```

### Protect Routes
```javascript
import { authenticate, authorize } from './src/middleware/auth.js';

router.delete('/:id', authenticate, authorize('admin'), deleteExample);
```

## 🎛️ Controllers (8 Functions)
1. `createExample()` - Create new
2. `getAllExamples()` - List with filters/pagination
3. `getExampleById()` - Get single
4. `updateExample()` - Update fields
5. `deleteExample()` - Delete single
6. `markAsCompleted()` - Mark as done
7. `getStatistics()` - Get stats
8. `deleteCompleted()` - Delete all done

## 🔧 Helper Functions (17+)
- `hashPassword()` - Hash passwords
- `comparePassword()` - Verify passwords
- `isValidEmail()` - Validate email
- `isValidURL()` - Validate URL
- `sanitizeString()` - Clean input
- `validatePagination()` - Pagination logic
- `formatResponse()` - Format responses
- `generateRandomString()` - Generate strings
- `isValidObjectId()` - Validate MongoDB IDs
- `pickFields()` - Extract fields
- `omitFields()` - Remove fields
- `dateDifference()` - Date math
- And more...

## 🚨 Error Codes
| Code | Status | Meaning |
|------|--------|---------|
| VALIDATION_ERROR | 400 | Invalid input |
| CAST_ERROR | 400 | Bad ID format |
| DUPLICATE_FIELD | 409 | Duplicate value |
| NOT_FOUND | 404 | Resource missing |
| INVALID_TOKEN | 401 | Bad JWT |
| TOKEN_EXPIRED | 401 | JWT expired |
| FORBIDDEN | 403 | No permission |

## 🐛 Troubleshooting

| Problem | Solution |
|---------|----------|
| MongoDB error | Check connection string, ensure mongod running |
| CORS error | Update CORS_ORIGIN in .env |
| Port in use | Change PORT in .env |
| Module error | Run `npm install` again |
| JWT error | Check JWT_SECRET in .env |

## 📚 Model Schema (Todo)
```javascript
{
  _id: ObjectId,
  title: String,           // Required, 3-100 chars
  description: String,     // Max 500 chars
  status: String,          // pending, in-progress, completed
  priority: String,        // low, medium, high
  dueDate: Date,           // Optional future date
  tags: [String],          // Array of tags
  completed: Boolean,      // Default false
  completedAt: Date,       // Auto-set when done
  createdAt: Date,         // Auto-generated
  updatedAt: Date          // Auto-updated
}
```

## 🔐 CORS Configuration
```javascript
cors({
  origin: process.env.CORS_ORIGIN,  // http://localhost:5173
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH'],
  allowedHeaders: ['Content-Type', 'Authorization']
})
```

## 📝 Response Format
```json
{
  "status": "success",
  "message": "Operation successful",
  "data": { /* payload */ },
  "pagination": { /* optional */ }
}
```

## 🚀 Deployment Checklist
- [ ] Set NODE_ENV=production
- [ ] Update MONGODB_URI
- [ ] Change JWT_SECRET (strong random)
- [ ] Update CORS_ORIGIN
- [ ] Enable HTTPS
- [ ] Set up logging
- [ ] Configure backups
- [ ] Test all endpoints

## 📖 Documentation Files
- **README.md** - Full API docs & features
- **SETUP.md** - Installation & quick start
- **API_SUMMARY.md** - Project overview
- **QUICK_REFERENCE.md** - This file

## 💡 Quick Tips
1. Always use .env for sensitive data
2. Check console for detailed error messages
3. Use Postman to test endpoints
4. Read README.md for complete docs
5. Controllers handle all business logic
6. Middleware runs before controllers
7. Models define data structure
8. Routes map URLs to controllers

---

**Your backend is ready! Start with:** `npm install && npm run dev`

**Visit:** http://localhost:5000/api/health ✅
