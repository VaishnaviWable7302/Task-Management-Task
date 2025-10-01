# TaskMaster - Task Management Application

A full-stack task management application with user authentication, task CRUD operations, and responsive design.

## Tech Stack

### Frontend
- **Framework**: React.js
- **Styling**: Tailwind CSS
- **State Management**: React Context API
- **Form Handling**: React Hook Form
- **Routing**: React Router v6

### Backend
- **Framework**: Node.js with Express
- **Database**: MongoDB with Mongoose ODM
- **Authentication**: JWT (JSON Web Tokens)
- **Validation**: Express Validator

## Features

- **User Authentication**: Register, login, and protected routes
- **Task Management**: Create, read, update, and delete tasks
- **Task Status**: Track task status (Pending, In-Progress, Completed)
- **Responsive Design**: Works on desktop and mobile devices
- **Form Validation**: Client and server-side validation

## Project Structure

```
task-management/
├── backend/                # Backend API
│   ├── middleware/         # Auth middleware
│   ├── models/             # MongoDB models
│   ├── routes/             # API routes
│   ├── .env                # Environment variables
│   ├── package.json        # Backend dependencies
│   └── server.js           # Express server
│
├── frontend/               # React frontend
│   ├── public/             # Static files
│   ├── src/
│   │   ├── components/     # Reusable components
│   │   ├── context/        # Context API state
│   │   ├── pages/          # Page components
│   │   ├── App.js          # Main app component
│   │   └── index.js        # React entry point
│   ├── package.json        # Frontend dependencies
│   └── tailwind.config.js  # Tailwind CSS config
│
└── README.md               # Project documentation
```

## Setup Instructions

### Prerequisites
- Node.js (v14+)
- MongoDB (local or Atlas)

### Quick Start (Root Directory)
1. Install all dependencies (root, backend, and frontend):
   ```
   npm run install-all
   ```

2. Start both backend and frontend concurrently:
   ```
   npm run dev
   ```

3. Open your browser and navigate to `http://localhost:3000`

### Alternative Setup (Individual Components)

#### Backend Setup
1. Navigate to the backend directory:
   ```
   cd backend
   ```

2. Install dependencies:
   ```
   npm install
   ```

3. Create a `.env` file with the following variables:
   ```
   PORT=5000
   MONGO_URI=your_mongodb_connection_string
   JWT_SECRET=your_jwt_secret_key
   JWT_EXPIRE=30d
   ```

4. Start the server:
   ```
   npm run dev
   ```

#### Frontend Setup
1. Navigate to the frontend directory:
   ```
   cd frontend
   ```

2. Install dependencies:
   ```
   npm install
   ```

3. Start the development server:
   ```
   npm start
   ```

4. Open your browser and navigate to `http://localhost:3000`

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register a new user
- `POST /api/auth/login` - Login a user

### Tasks
- `GET /api/tasks` - Get all tasks for the authenticated user
- `POST /api/tasks` - Create a new task
- `PUT /api/tasks/:id` - Update a task
- `DELETE /api/tasks/:id` - Delete a task

## Deployment

### Backend Deployment (Render)
1. Create a new Web Service on Render
2. Connect your GitHub repository
3. Set the build command: `npm install`
4. Set the start command: `node server.js`
5. Add environment variables from your `.env` file

### Frontend Deployment (Vercel)
1. Connect your GitHub repository to Vercel
2. Set the build command: `npm run build`
3. Set the output directory: `build`
4. Configure environment variables if needed

## Future Enhancements

1. **Mobile App**: Develop a React Native mobile app that connects to the same backend
2. **Task Categories**: Add the ability to categorize tasks
3. **Task Priorities**: Implement priority levels for tasks
4. **Notifications**: Add email/push notifications for task deadlines
5. **Team Collaboration**: Allow users to share tasks with team members
6. **Task Comments**: Enable commenting on tasks
7. **File Attachments**: Allow file uploads for tasks
8. **Dark Mode**: Implement a dark mode theme
9. **Analytics**: Add task completion analytics and reports
10. **Offline Support**: Implement offline functionality with local storage

## Security Considerations

- Passwords are hashed using bcrypt
- JWT authentication for protected routes
- Input validation on both client and server
- CORS configured for API security
- Environment variables for sensitive information

## Challenges and Solutions

### Challenge 1: Authentication Flow
**Solution**: Implemented JWT-based authentication with protected routes in React using Context API for global state management.

### Challenge 2: Task Status Management
**Solution**: Created a flexible status system with visual indicators and easy-to-use dropdown selection.

### Challenge 3: Responsive Design
**Solution**: Used Tailwind CSS to create a mobile-first responsive design that works well on all device sizes.

## License

MIT

## Author

Your Name