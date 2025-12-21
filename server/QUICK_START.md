# 🚀 Quick Start Guide - MERN Todo List

## One-Minute Setup

### Terminal 1: Start the Server
```bash
cd server
npm install
npm run dev
```

**Expected output:**
```
✅ Server running on port 5000
📍 Environment: development
```

### Terminal 2: Start the Client
```bash
cd client
npm install
npm run dev
```

**Expected output:**
```
➜  Local:   http://localhost:5173/
```

### Open Your Browser
Visit: **http://localhost:5173**

---

## ✨ Features at a Glance

| Feature | How to Use |
|---------|-----------|
| 📝 **Create Todo** | Type title + description, click "Add Todo" |
| ✅ **Mark Complete** | Click checkbox next to todo |
| ✏️ **Edit Todo** | Click "Edit" button, modify, click "Update" |
| 🗑️ **Delete Todo** | Click "Delete" button, confirm |
| 📊 **View Stats** | See total, pending, and completed counts |

---

## 🔧 Configuration (First Time Only)

### 1. Server Setup
```bash
cd server
cp .env.example .env
```

Edit `.env`:
```env
NODE_ENV=development
PORT=5000
CORS_ORIGIN=http://localhost:5173
MONGODB_URI=mongodb://localhost:27017/todolist
```

### 2. MongoDB Setup

**Option A: Local MongoDB**
```bash
mongod
```

**Option B: MongoDB Atlas**
1. Create account at mongodb.com
2. Create cluster
3. Get connection string
4. Paste into MONGODB_URI in .env

---

## 🎯 Common Commands

**Server Development:**
```bash
cd server
npm run dev    # Start with auto-reload
npm start      # Start production
```

**Client Development:**
```bash
cd client
npm run dev    # Start development server
npm build      # Build for production
```

---

## ✅ Verify Everything Works

1. **Server Health Check:**
   ```bash
   curl http://localhost:5000/api/health
   ```
   Should return: `{"status":"success","message":"Server is running"}`

2. **Get All Todos:**
   ```bash
   curl http://localhost:5000/api/todos
   ```
   Should return: `{"status":"success","data":[]}`

3. **Test in Browser:**
   - Open http://localhost:5173
   - Create a todo
   - Refresh page (data should persist)

---

## 🐛 Quick Troubleshooting

| Problem | Solution |
|---------|----------|
| Server won't start | Check port 5000 is free, MongoDB is running |
| Client won't start | Check port 5173 is free, run `npm install` |
| Can't create todos | Check server is running, CORS is enabled |
| Database empty | Verify MongoDB connection string |
| Styles not loading | Ensure Tailwind CSS is installed |

---

## 📁 Project Structure

```
todolist/
├── server/                    # Backend (Express + MongoDB)
│   ├── src/
│   │   ├── models/Todo.js
│   │   ├── controllers/todoController.js
│   │   └── routes/todoRoutes.js
│   └── index.js
│
└── client/                    # Frontend (React + Vite)
    └── src/
        ├── App.jsx
        ├── components/
        │   ├── TodoForm.jsx
        │   ├── TodoItem.jsx
        │   └── TodoList.jsx
        └── utils/dateUtils.js
```

---

## 🎨 UI Preview

```
┌─────────────────────────────────┐
│      📝 My Todo List             │
│  Organize your tasks & productivity
├─────────────────────────────────┤
│ [Input] Title                   │
│ [Textarea] Description          │
│ [Button] Add Todo               │
├─────────────────────────────────┤
│ Total: 5 | Pending: 3 | ✅: 2   │
├─────────────────────────────────┤
│ ☐ Learn MERN                    │
│   Created: Jan 15               │
│   [Edit] [Delete]               │
├─────────────────────────────────┤
│ ☑ First Task (completed)        │
│ ☑ Second Task (completed)       │
├─────────────────────────────────┤
│ [Refresh Todos]                 │
└─────────────────────────────────┘
```

---

## 🔌 API Endpoints

All endpoints use JSON and are relative to `http://localhost:5000/api/todos`

```bash
# Get all todos
GET /

# Create todo
POST /
Body: {"title":"Task","description":"Details"}

# Get one todo
GET /:id

# Update todo
PUT /:id
Body: {"title":"Updated","completed":true}

# Delete todo
DELETE /:id
```

---

## 💡 Tips

1. **Auto-reload:** Both servers auto-reload on file changes
2. **Error Messages:** Check browser console and terminal for debug info
3. **Fresh Start:** Delete MongoDB and restart for clean slate
4. **Production:** Set NODE_ENV=production before deployment

---

## 📚 Full Documentation

For detailed setup, see: `MERN_SETUP_GUIDE.md`

---

## ✅ Success Checklist

- [ ] Both npm installs completed
- [ ] .env file configured
- [ ] Server running on port 5000
- [ ] Client running on port 5173
- [ ] Browser shows Todo List
- [ ] Can create a todo
- [ ] Refresh page, todo still there
- [ ] Can update/delete todos

---

## 🎉 Ready to Go!

You now have a fully functional MERN Todo List application!

**Next Steps:**
1. Add more features
2. Deploy to production
3. Add user authentication
4. Customize styling

**Happy Coding! 🚀**
