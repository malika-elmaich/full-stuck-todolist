# MERN Todo List Application - Setup Guide

## 🚀 Project Overview

This is a complete **MERN Stack** (MongoDB, Express, React, Node.js) Todo List application with a clean and modern interface.

### Architecture
```
MERN Stack Todo App
├── Frontend (React + Vite)
│   ├── Port: 5173
│   └── Handles UI and state management
│
└── Backend (Express + MongoDB)
    ├── Port: 5000
    └── RESTful API endpoints
```

---

## 📦 Server Setup (Backend)

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (local or MongoDB Atlas account)
- npm or yarn

### Installation Steps

1. **Navigate to server folder**
   ```bash
   cd server
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Configure environment variables**
   ```bash
   # Copy the template
   cp .env.example .env
   
   # Edit .env file
   ```

4. **Edit `.env` file** with your configuration:
   ```env
   NODE_ENV=development
   PORT=5000
   CORS_ORIGIN=http://localhost:5173
   
   # MongoDB Local
   MONGODB_URI=mongodb://localhost:27017/todolist
   
   # OR MongoDB Atlas (Cloud)
   # MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/todolist
   ```

5. **Start MongoDB** (if using local MongoDB)
   ```bash
   mongod
   ```

6. **Start the server**
   ```bash
   npm run dev
   ```

   **Expected Output:**
   ```
   ✅ Server running on port 5000
   📍 Environment: development
   🔗 Health check: http://localhost:5000/api/health
   ```

### Server File Structure
```
server/
├── index.js                    # Main entry point
├── package.json                # Dependencies
├── .env.example                # Config template
├── .gitignore
│
└── src/
    ├── config/
    │   └── database.js         # MongoDB connection
    │
    ├── models/
    │   └── Todo.js             # Todo schema
    │
    ├── controllers/
    │   └── todoController.js   # Business logic
    │
    ├── routes/
    │   └── todoRoutes.js       # API endpoints
    │
    ├── middleware/
    │   ├── errorHandler.js     # Error handling
    │   └── auth.js             # Authentication
    │
    └── utils/
        └── helpers.js          # Utility functions
```

### API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/health` | Health check |
| GET | `/api/todos` | Get all todos |
| POST | `/api/todos` | Create new todo |
| GET | `/api/todos/:id` | Get single todo |
| PUT | `/api/todos/:id` | Update todo |
| DELETE | `/api/todos/:id` | Delete todo |

---

## 🎨 Client Setup (Frontend)

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Installation Steps

1. **Navigate to client folder**
   ```bash
   cd client
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```

   **Expected Output:**
   ```
   ➜  Local:   http://localhost:5173/
   ➜  press h to show help
   ```

4. **Open in browser**
   - Visit `http://localhost:5173`

### Client File Structure
```
client/
├── index.html
├── vite.config.js
├── tailwind.config.js
├── package.json
│
└── src/
    ├── App.jsx                 # Main component
    ├── main.jsx                # Entry point
    ├── index.css               # Global styles
    │
    ├── components/
    │   ├── TodoForm.jsx        # Add/Edit form
    │   ├── TodoItem.jsx        # Individual todo
    │   └── TodoList.jsx        # Todo list display
    │
    └── utils/
        └── dateUtils.js        # Date formatting
```

---

## 🎯 Features

### ✅ Frontend Features
- **Create Todos** - Add new todos with title and description
- **View Todos** - Display all todos (pending and completed)
- **Update Todos** - Edit existing todos
- **Toggle Completion** - Mark todos as done/pending
- **Delete Todos** - Remove todos permanently
- **Real-time Stats** - Shows total, pending, and completed count
- **Responsive Design** - Works on desktop, tablet, and mobile
- **Clean UI** - Modern Tailwind CSS styling
- **Success/Error Messages** - User feedback for all actions

### ✅ Backend Features
- **RESTful API** - Standard REST endpoints
- **MongoDB Integration** - Persistent data storage
- **Error Handling** - Comprehensive error management
- **CORS Support** - Cross-origin requests enabled
- **Input Validation** - Server-side validation
- **Timestamps** - createdAt and updatedAt fields

---

## 🔄 Data Flow

### Create Todo
```
User Input → TodoForm → API POST /api/todos → MongoDB → TodoList Update
```

### Update Todo
```
Edit Button → TodoForm (pre-filled) → API PUT /api/todos/:id → MongoDB → TodoList Update
```

### Delete Todo
```
Delete Button → Confirmation → API DELETE /api/todos/:id → MongoDB → TodoList Update
```

### Toggle Completion
```
Checkbox Click → API PUT /api/todos/:id → MongoDB → TodoList Update
```

---

## 🔧 Configuration

### Server Configuration (.env)
```env
# Server
NODE_ENV=development          # development or production
PORT=5000                     # Server port
CORS_ORIGIN=http://localhost:5173  # Frontend URL

# Database
MONGODB_URI=mongodb://localhost:27017/todolist
# OR for MongoDB Atlas:
MONGODB_URI=mongodb+srv://user:password@cluster.mongodb.net/todolist
```

### Client Configuration
- **API Base URL**: `http://localhost:5000/api/todos`
- **Port**: 5173 (default Vite port)
- **Framework**: React 18
- **Styling**: Tailwind CSS

---

## 📋 Todo Schema

```javascript
{
  _id: ObjectId,
  title: String,              // Required
  description: String,        // Optional
  completed: Boolean,         // Default: false
  createdAt: Date,           // Auto-generated
  updatedAt: Date            // Auto-updated
}
```

---

## 🧪 Testing the Application

### Using the UI
1. Open `http://localhost:5173` in your browser
2. Enter a todo title and optionally a description
3. Click "Add Todo" button
4. Your todo appears in the list
5. Click "Edit" to modify or checkbox to mark complete
6. Click "Delete" to remove

### Using cURL (API Testing)

**Get all todos:**
```bash
curl http://localhost:5000/api/todos
```

**Create a todo:**
```bash
curl -X POST http://localhost:5000/api/todos \
  -H "Content-Type: application/json" \
  -d '{"title":"Learn MERN","description":"Complete the MERN tutorial"}'
```

**Update a todo:**
```bash
curl -X PUT http://localhost:5000/api/todos/[TODO_ID] \
  -H "Content-Type: application/json" \
  -d '{"title":"Updated Title","completed":true}'
```

**Delete a todo:**
```bash
curl -X DELETE http://localhost:5000/api/todos/[TODO_ID]
```

---

## 🐛 Troubleshooting

### Server Issues

**Error: "MongoDB connection failed"**
- Ensure MongoDB is running: `mongod`
- Check MONGODB_URI in `.env`
- Verify MongoDB Atlas credentials (if using cloud)

**Error: "Port 5000 already in use"**
- Change PORT in `.env`
- Or kill the process: `lsof -ti:5000 | xargs kill -9` (Mac/Linux)

**Error: "CORS error"**
- Ensure CORS_ORIGIN in `.env` matches frontend URL
- Default: `http://localhost:5173`

### Client Issues

**Error: "Cannot connect to server"**
- Verify server is running on port 5000
- Check CORS configuration
- Ensure API URL is correct

**Error: "Module not found"**
- Run `npm install` again
- Clear node_modules: `rm -rf node_modules && npm install`

**Styles not loading**
- Ensure Tailwind CSS is properly configured
- Check `tailwind.config.js` exists

---

## 📊 Response Format

### Success Response
```json
{
  "status": "success",
  "message": "Todos retrieved successfully",
  "data": [
    {
      "_id": "507f1f77bcf86cd799439011",
      "title": "Learn MERN",
      "description": "Complete the tutorial",
      "completed": false,
      "createdAt": "2024-01-15T10:30:00Z",
      "updatedAt": "2024-01-15T10:30:00Z"
    }
  ],
  "count": 1
}
```

### Error Response
```json
{
  "status": "error",
  "message": "Invalid todo ID format"
}
```

---

## 🚀 Running Both Servers Simultaneously

### Terminal 1 (Server)
```bash
cd server
npm install
npm run dev
```

### Terminal 2 (Client)
```bash
cd client
npm install
npm run dev
```

Then open: `http://localhost:5173`

---

## 📚 Key Technologies

**Backend:**
- Express.js - Web framework
- Mongoose - MongoDB ODM
- Node.js - JavaScript runtime
- cors - Cross-origin support
- dotenv - Environment configuration

**Frontend:**
- React 18 - UI library
- Vite - Build tool
- Tailwind CSS - Utility-first CSS
- ES6+ - Modern JavaScript

---

## 🎨 UI Components

### TodoForm
- Input field for title
- Textarea for description
- Submit button (Add/Update)
- Error handling
- Loading state

### TodoItem
- Checkbox for completion toggle
- Title and description display
- Timestamps
- Edit button
- Delete button
- Visual feedback for completed todos

### TodoList
- Separates pending and completed todos
- Empty state message
- Stats display
- Sorted by creation date

---

## 💾 Database

### MongoDB Collection: todos
```javascript
db.todos.find()
// Returns:
[
  {
    "_id": ObjectId("..."),
    "title": "Sample Todo",
    "description": "This is a sample",
    "completed": false,
    "createdAt": ISODate("2024-01-15T10:30:00Z"),
    "updatedAt": ISODate("2024-01-15T10:30:00Z")
  }
]
```

---

## 🔐 Security Notes

- Input validation on both frontend and backend
- Proper error handling without exposing sensitive info
- CORS configured for specific origin
- MongoDB injection prevention via Mongoose

---

## 📈 Future Enhancements

- User authentication (login/signup)
- Persistent user sessions
- Todo categories/tags
- Due dates and reminders
- Search and filter functionality
- Dark mode toggle
- Todo sharing
- Cloud sync

---

## 📞 Support

For issues or questions:
1. Check the troubleshooting section
2. Review console logs (browser and terminal)
3. Verify all dependencies are installed
4. Ensure MongoDB is running
5. Check that ports 5000 and 5173 are available

---

## ✅ Checklist

Before deploying:

- [ ] Server dependencies installed
- [ ] Client dependencies installed
- [ ] MongoDB configured and running
- [ ] .env file created with correct values
- [ ] Server starts without errors
- [ ] Client loads without errors
- [ ] Can create, read, update, delete todos
- [ ] No console errors
- [ ] CORS working correctly

---

## 🎉 You're All Set!

Your MERN Todo List application is ready to use. Start both servers and enjoy managing your todos!

**Questions?** Check the console logs or the README files in respective folders.

**Happy Coding! 🚀**
