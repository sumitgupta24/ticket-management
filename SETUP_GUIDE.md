# Quick Start Guide

## Get Started in 5 Minutes

### Option 1: Automatic Setup (Recommended)

1. Install all dependencies at once:
```bash
npm run install-all
```

2. Set up environment files:
```bash
# Backend
cp backend/.env.example backend/.env
# Frontend
cp frontend/.env.example frontend/.env
```

3. Update `backend/.env` with your MongoDB URI:
```env
MONGODB_URI=mongodb://localhost:27017/merchant-support-desk
JWT_SECRET=your_super_secret_key_here
```

4. Start both servers:
```bash
npm run dev
```

This runs backend on `http://localhost:5000` and frontend on `http://localhost:5173`

---

### Option 2: Manual Setup

#### Backend
```bash
cd backend
npm install
cp .env.example .env
# Edit .env with your values
npm run dev
```

#### Frontend (in another terminal)
```bash
cd frontend
npm install
npm run dev
```

---

## Environment Variables

### Backend (.env)
```env
NODE_ENV=development
PORT=5000
MONGODB_URI=mongodb://localhost:27017/merchant-support-desk
JWT_SECRET=change_this_to_something_secret
JWT_EXPIRE=7d
```

### Frontend (.env)
```env
VITE_API_BASE_URL=http://localhost:5000/api
```

---

## Test Account

After starting the app:

1. Go to `http://localhost:5173`
2. Sign up with any email/password:
   - Name: John Merchant
   - Email: john@example.com
   - Password: password123

3. Create a test ticket with:
   - Subject: "Payment integration issue"
   - Message: "I'm having trouble integrating payment system with my store"
   - Priority: High

4. Try all features:
   - Update ticket status
   - Filter by priority/status
   - Search by keyword
   - Check dashboard stats

---

## Troubleshooting

### MongoDB Connection Error
- Make sure MongoDB is running locally or connection string is correct
- For MongoDB Atlas, use full connection string in `.env`

### Port Already in Use
- Backend: Change PORT in `.env` (default 5000)
- Frontend: Vite will use next available port

### Dependencies Not Installing
```bash
rm -rf node_modules package-lock.json
npm install
```

### CORS Errors
- Check that backend is running on http://localhost:5000
- Verify VITE_API_BASE_URL in frontend/.env

---

## Useful Commands

```bash
# Start only backend
npm run backend

# Start only frontend
npm run frontend

# Build for production
npm run build

# Build frontend for deployment
cd frontend && npm run build
```

---

## Key Endpoints to Test

Using Postman or curl:

### Signup
```bash
POST http://localhost:5000/api/auth/signup
Content-Type: application/json

{
  "name": "John Merchant",
  "email": "john@example.com",
  "password": "password123",
  "confirmPassword": "password123"
}
```

### Login
```bash
POST http://localhost:5000/api/auth/login
Content-Type: application/json

{
  "email": "john@example.com",
  "password": "password123"
}
```

### Create Ticket (with JWT token)
```bash
POST http://localhost:5000/api/tickets
Content-Type: application/json
Authorization: Bearer YOUR_JWT_TOKEN

{
  "subject": "Payment integration issue",
  "message": "I'm having trouble integrating...",
  "priority": "High"
}
```

### Get Tickets with Filters
```bash
GET http://localhost:5000/api/tickets?status=NEW&priority=High&page=1&limit=10
Authorization: Bearer YOUR_JWT_TOKEN
```

---

## Database Structure

### Users Collection
```javascript
{
  _id: ObjectId,
  name: String,
  email: String,
  password: String (hashed),
  createdAt: Date,
  updatedAt: Date
}
```

### Tickets Collection
```javascript
{
  _id: ObjectId,
  userId: ObjectId (ref: User),
  subject: String,
  message: String,
  priority: String (Low|Medium|High),
  status: String (NEW|INVESTIGATING|RESOLVED),
  createdAt: Date,
  updatedAt: Date
}
```

---

## Customization

### Change Colors
Edit `frontend/src/index.css` or `frontend/tailwind.config.js`

### Change API Base URL
Update `frontend/.env`:
```env
VITE_API_BASE_URL=https://your-api.com/api
```

### Change Database
Update backend connection in `backend/config/db.js`

---

## Deployment

### Frontend
1. Build: `npm run build` in frontend folder
2. Deploy `dist` folder to Vercel, Netlify, or GitHub Pages

### Backend
1. Use Heroku, Railway, Render, or AWS
2. Set environment variables on hosting platform
3. Deploy git repo or Docker image

---

