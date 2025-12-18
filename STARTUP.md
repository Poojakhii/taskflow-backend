# TaskFlow - Quick Start Guide

## 🚀 How to Run the Application

### Option 1: Manual Start (Recommended for Development)

1. **Start the Backend Server** (Terminal 1):
   ```bash
   cd taskflow
   node src/server.js
   ```
   You should see: `Server running on port 5000`

2. **Start the Frontend** (Terminal 2):
   ```bash
   cd taskflow
   npm run dev
   ```
   You should see: `Ready in X ms` and `Local: http://localhost:3000`

3. **Open your browser** and go to: `http://localhost:3000`

### Option 2: Single Command (Requires concurrently package)

```bash
npm install -g concurrently
npm run dev:full
```

## 🔧 Troubleshooting

### "Network error. Please try again"
- Make sure the backend server is running on port 5000
- Check the server status indicator in the top-right corner of the UI
- Verify no other application is using port 5000

### Database Issues
```bash
npx prisma migrate dev
npx prisma generate
```

### Port Already in Use
```bash
# Kill process on port 5000
netstat -ano | findstr :5000
taskkill /PID <PID_NUMBER> /F

# Kill process on port 3000  
netstat -ano | findstr :3000
taskkill /PID <PID_NUMBER> /F
```

## 📱 Testing the Application

1. **Register a new account** at `/register`
2. **Login** at `/login` 
3. **Manage tasks** at `/dashboard`
4. **View profile** at `/profile`

## 🎯 Features Available

- ✅ User Registration & Login
- ✅ Task Creation, Update, Delete
- ✅ Task Completion Toggle
- ✅ Responsive Design
- ✅ Real-time Server Status
- ✅ Error Handling & Validation

## 🔍 Debug Information

The application now includes:
- Console logging for API requests
- Server status indicator
- Detailed error messages
- Network connectivity checks

Check the browser console (F12) for detailed debug information if you encounter issues.