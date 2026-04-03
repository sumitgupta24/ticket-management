# Merchant Support Desk

A production-ready MERN stack application for managing merchant support tickets. Allows merchants to create, track, and manage support tickets with priority levels and status tracking.

## Tech Stack

- **Frontend**: React 18 + Vite
- **Backend**: Node.js + Express.js
- **Database**: MongoDB + Mongoose
- **Styling**: Tailwind CSS
- **State Management**: React Context API
- **HTTP Client**: Axios
- **Authentication**: JWT (JSON Web Tokens)
- **Password Hashing**: bcryptjs

## Project Structure

```
ticket-management/
├── backend/
│   ├── controllers/
│   │   ├── auth.controller.js
│   │   └── ticket.controller.js
│   ├── models/
│   │   ├── user.model.js
│   │   └── ticket.model.js
│   ├── routes/
│   │   ├── auth.routes.js
│   │   └── ticket.routes.js
│   ├── middleware/
│   │   ├── auth.middleware.js
│   │   └── error.middleware.js
│   ├── config/
│   │   └── db.js
│   ├── utils/
│   │   └── response.js
│   ├── server.js
│   ├── package.json
│   └── .env.example
│
└── frontend/
    ├── src/
    │   ├── components/
    │   │   ├── Toast.jsx
    │   │   ├── Sidebar.jsx
    │   │   ├── TicketCard.jsx
    │   │   ├── TicketModal.jsx
    │   │   ├── StatCard.jsx
    │   │   ├── Button.jsx
    │   │   ├── Input.jsx
    │   │   ├── Textarea.jsx
    │   │   └── ProtectedRoute.jsx
    │   ├── pages/
    │   │   ├── LoginPage.jsx
    │   │   ├── SignupPage.jsx
    │   │   ├── DashboardPage.jsx
    │   │   ├── TicketsPage.jsx
    │   │   └── CreateTicketPage.jsx
    │   ├── context/
    │   │   └── AuthContext.jsx
    │   ├── hooks/
    │   │   ├── useAuth.js
    │   │   └── useToast.js
    │   ├── services/
    │   │   ├── api.js
    │   │   └── ticketService.js
    │   ├── App.jsx
    │   ├── main.jsx
    │   └── index.css
    ├── index.html
    ├── vite.config.js
    ├── tailwind.config.js
    ├── postcss.config.js
    ├── package.json
    └── .env.example
```

## Features

### Core Features
- **User Authentication**: Secure signup/login with JWT and password hashing
- **Ticket Management**: Create, view, and update support tickets
- **Status Tracking**: Track tickets through multiple statuses (NEW, INVESTIGATING, RESOLVED)
- **Priority Levels**: Assign priority (Low, Medium, High) to tickets
- **Search & Filter**: Filter tickets by status, priority, and search by keyword
- **Pagination**: View tickets with pagination controls

### Dashboard Features
- **Statistics Dashboard**: View total, resolved, and pending tickets
- **Responsive Design**: Works seamlessly on desktop and mobile
- **Toast Notifications**: Real-time feedback for user actions
- **Protected Routes**: Secure authentication-based routing

## Authentication

- JWT-based token authentication
- Password hashing with bcryptjs
- Token stored in localStorage
- Automatic token refresh on API calls
- Protected routes requiring authentication

## UI/UX Design

- **Clean & Modern**: Minimalist design with natural color palette
- **Subtle Interactions**: Smooth hover effects and transitions
- **Soft Shadows**: Professional, not overdone shadows
- **Color Scheme**: Cream, muted green, light gray
- **Accessibility**: Semantic HTML and ARIA labels
- **Responsive**: Mobile-friendly layout

### Status Colors
- **NEW**: Gray
- **INVESTIGATING**: Yellow
- **RESOLVED**: Green

### Priority Colors
- **Low**: Blue
- **Medium**: Orange
- **High**: Red

## 🛠️ Setup Instructions

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (local or Atlas)
- npm or yarn

### Backend Setup

1. Navigate to backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Create `.env` file from `.env.example`:
```bash
cp .env.example .env
```

4. Update `.env` with your values:
```env
NODE_ENV=development
PORT=5000
MONGODB_URI=mongodb://localhost:27017/merchant-support-desk
JWT_SECRET=your_super_secret_jwt_key_change_in_production
JWT_EXPIRE=7d
```

5. Start MongoDB (if local):
```bash
# Windows
mongod

# Mac/Linux
brew services start mongodb-community
```

6. Start the backend server:
```bash
npm run dev
```

Server will run on `http://localhost:5000`

### Frontend Setup

1. Navigate to frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Create `.env` file from `.env.example`:
```bash
cp .env.example .env
```

4. The `.env` already has the correct API URL:
```env
VITE_API_BASE_URL=http://localhost:5000/api
```

5. Start the development server:
```bash
npm run dev
```

Frontend will run on `http://localhost:5173`

## API Endpoints

### Authentication
- `POST /api/auth/signup` - Register new user
- `POST /api/auth/login` - Login user

### Tickets (Protected Routes)
- `POST /api/tickets` - Create new ticket
- `GET /api/tickets` - Get all tickets with pagination & filtering
- `GET /api/tickets/:id` - Get single ticket
- `PATCH /api/tickets/:id` - Update ticket status
- `GET /api/tickets/stats/summary` - Get ticket statistics

## Testing the Application

1. Sign up for a new account
2. Create a sample ticket with a subject and message
3. View all tickets with filters and search
4. Click on a ticket to view details
5. Update ticket status through the modal
6. Check dashboard statistics

## 🔒 Security Features

- Passwords hashed with bcryptjs (salt rounds: 10)
- JWT authentication with 7-day expiration
- Protected API routes requiring authentication
- Input validation on both frontend and backend
- Error handling with meaningful messages
- Environment variables for sensitive data

## Build & Deployment

### Frontend Build
```bash
cd frontend
npm run build
```

This creates a `dist` folder ready for deployment.

### Backend Deployment
- Use Node.js hosting (Heroku, Railway, Render, etc.)
- Set environment variables on hosting platform
- Ensure MongoDB URI points to cloud database
- Keep JWT_SECRET secure and unique

## Future Improvements

- Add email notifications for ticket updates
- Implement ticket history/activity log
- Add file attachments to tickets
- Admin dashboard for all tickets
- Ticket assignment to support staff
- Real-time notifications with Socket.io
- Multi-language support
- Dark mode theme
- Advanced analytics and reporting
- Rate limiting on API endpoints
- Customer feedback/satisfaction ratings

## Development Notes

- Follow MVC pattern strictly in backend
- Keep components small and reusable
- Use Context API for global state
- Avoid prop drilling with custom hooks
- Implement proper error boundaries
- Test API endpoints before frontend integration

## Code Style

- Use async/await over promises
- Keep functions pure and single-responsibility
- Use meaningful variable names
- Add comments for complex logic
- Avoid console.logs in production
- Use environment variables for configuration

## 🤝 Contributing

1. Create a feature branch
2. Make your changes
3. Test thoroughly
4. Submit a pull request

## License

MIT License - feel free to use this project for learning and commercial purposes.

## 📞 Support

For issues and questions:
1. Check the error message carefully
2. Verify environment variables are set
3. Ensure MongoDB is running
4. Check network tab in browser DevTools
5. Review console for error logs

## Key Technologies Explained

### Vite
- Ultra-fast frontend build tool
- Hot module replacement for instant updates
- Optimized production bundles

### Mongoose
- MongoDB object modeling
- Schema validation
- Middleware hooks for data transformation

### React Context API
- Global state management without Redux
- Perfect for authentication state
- Reduces prop drilling

### Tailwind CSS
- Utility-first CSS framework
- Minimal CSS file size
- Rapid UI development
- No naming conflicts

---

**Built with passion for merchant support teams**
#   t i c k e t - m a n a g e m e n t  
 