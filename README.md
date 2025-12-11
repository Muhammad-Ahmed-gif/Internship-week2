<<<<<<< HEAD
# FutureXcel Week 2 - Secure Authentication System

A full-stack authentication system with secure signup/login, password hashing, and JWT token-based sessions.

## Features

✅ **Backend Authentication**
- Signup endpoint with validation
- Login endpoint with validation
- Password hashing using bcrypt (10 salt rounds)
- JWT token generation and management
- httpOnly cookies for secure token storage
- Authentication middleware to protect API endpoints

✅ **Frontend**
- Beautiful, modern UI with gradient design
- Signup form with client-side validation
- Login form with client-side validation
- Error handling and user feedback
- Protected routes and dashboard
- Responsive design

✅ **Security Features**
- Passwords are never stored in plaintext (bcrypt hashing)
- JWT tokens stored in httpOnly cookies (prevents XSS attacks)
- Token expiration (7 days default)
- Protected API endpoints require authentication
- CORS configured for secure cross-origin requests

## Tech Stack

**Backend:**
- Node.js & Express
- MongoDB & Mongoose
- bcryptjs (password hashing)
- jsonwebtoken (JWT tokens)
- express-validator (input validation)
- cookie-parser (httpOnly cookies)

**Frontend:**
- React
- React Router
- Axios (HTTP client)
- Modern CSS with animations

## Setup Instructions

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (local installation or MongoDB Atlas)
- npm or yarn

### Installation

1. **Install backend dependencies:**
   ```bash
   npm install
   ```

2. **Install frontend dependencies:**
   ```bash
   cd client
   npm install
   cd ..
   ```

3. **Set up environment variables:**
   Create a `.env` file in the root directory:
   ```env
   PORT=5000
   MONGODB_URI=mongodb://localhost:27017/futurexcel-auth
   JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
   JWT_EXPIRES_IN=7d
   NODE_ENV=development
   ```

4. **Start MongoDB:**
   - If using local MongoDB, ensure it's running
   - If using MongoDB Atlas, update `MONGODB_URI` in `.env`

5. **Run the application:**
   
   **Option 1: Run both servers separately**
   ```bash
   # Terminal 1 - Backend
   npm run server
   
   # Terminal 2 - Frontend
   cd client
   npm start
   ```
   
   **Option 2: Run both servers concurrently (if concurrently is installed)**
   ```bash
   npm run dev
   ```

6. **Access the application:**
   - Frontend: http://localhost:3000
   - Backend API: http://localhost:5000

## API Endpoints

### Authentication Routes (`/api/auth`)

- `POST /api/auth/signup` - Create a new user account
  - Body: `{ name, email, password }`
  - Returns: User object (without password) and sets httpOnly cookie

- `POST /api/auth/login` - Login user
  - Body: `{ email, password }`
  - Returns: User object (without password) and sets httpOnly cookie

- `POST /api/auth/logout` - Logout user
  - Clears httpOnly cookie

- `GET /api/auth/me` - Get current authenticated user
  - Returns: User object if authenticated

### Protected Routes (`/api/protected`)

All routes require authentication (httpOnly cookie with valid JWT token)

- `GET /api/protected/dashboard` - Get dashboard data
- `GET /api/protected/profile` - Get user profile data

## Security Implementation Details

### Password Hashing
- Uses `bcryptjs` with 10 salt rounds
- Passwords are hashed before storing in database
- Never stored or transmitted in plaintext

### Token Storage
- **httpOnly Cookies (Recommended):** 
  - Tokens stored in httpOnly cookies
  - Prevents JavaScript access (XSS protection)
  - Automatically sent with requests
  - Secure flag enabled in production
  
- **Alternative (if httpOnly not possible):**
  - Could use localStorage, but NOT recommended
  - Security tradeoff: Vulnerable to XSS attacks
  - If using localStorage, implement additional security measures

### Authentication Middleware
- Validates JWT token from httpOnly cookie
- Verifies token signature and expiration
- Attaches user object to request
- Returns 401 if authentication fails

## Project Structure

```
.
├── server/
│   ├── index.js              # Express server setup
│   ├── models/
│   │   └── User.js           # User model (Mongoose)
│   ├── routes/
│   │   ├── auth.js           # Authentication routes
│   │   └── protected.js      # Protected routes
│   └── middleware/
│       └── auth.js           # Authentication middleware
├── client/
│   ├── public/
│   │   └── index.html
│   └── src/
│       ├── App.js            # Main app component
│       ├── components/
│       │   ├── Signup.js     # Signup form
│       │   ├── Login.js      # Login form
│       │   ├── Dashboard.js  # Protected dashboard
│       │   ├── Navbar.js     # Navigation bar
│       │   └── Footer.js     # Footer with brand rule
│       └── ...
├── package.json
└── README.md
```

## Brand Rule

The footer displays: **"Built by [Your Name]"**

To update the name, edit `client/src/components/Footer.js` and replace `[Your Name]` with your actual name.

## Common Issues & Solutions

### MongoDB Connection Error
- Ensure MongoDB is running locally, or
- Update `MONGODB_URI` in `.env` with your MongoDB Atlas connection string

### CORS Errors
- Backend is configured to accept requests from `http://localhost:3000`
- Update CORS origin in `server/index.js` if using different port

### Cookie Not Being Set
- Ensure `credentials: true` in axios config (already set)
- Check browser console for cookie settings
- In production, ensure `secure: true` flag is set

### Token Expired
- Default expiration is 7 days
- User will need to login again after expiration
- Update `JWT_EXPIRES_IN` in `.env` to change expiration

## Testing the Application

1. **Signup:**
   - Navigate to `/signup`
   - Fill in name, email, and password (min 6 characters)
   - Submit form
   - Should redirect to dashboard

2. **Login:**
   - Navigate to `/login`
   - Enter email and password
   - Submit form
   - Should redirect to dashboard

3. **Protected Routes:**
   - Try accessing `/api/protected/dashboard` without authentication
   - Should return 401 Unauthorized
   - After login, should return dashboard data

4. **Logout:**
   - Click logout button
   - Should clear cookie and redirect to login

## Notes

- All passwords are hashed using bcrypt before storage
- JWT tokens are stored in httpOnly cookies for security
- Frontend automatically includes cookies in API requests
- Protected routes require valid authentication token
- Form validation happens both client-side and server-side

## License

ISC

---

**Built by [Your Name]** - Update in `client/src/components/Footer.js`

=======
# Internship-week2
>>>>>>> caf8029f94e84c6df81490903d686b04600eb632
