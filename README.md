# MERN Stack Notes Application

Full-stack notes application built with MongoDB, Express, React, and Node.js. Features user management and CRUD operations for notes.

## 🚀 Tech Stack

### Backend
- **Node.js** - JavaScript runtime
- **Express 5** - Web framework
- **MongoDB** - NoSQL database
- **Mongoose** - ODM for MongoDB
- **CORS** - Cross-origin resource sharing
- **dotenv** - Environment variables

### Frontend
- **React 19** - UI library
- **Vite** - Build tool and dev server
- **React Router DOM v7** - Client-side routing
- **Axios** - HTTP client
- **Bootstrap 5** - UI framework
- **React Datepicker** - Date selection
- **React Toastify** - Toast notifications
- **timeago.js** - Relative time formatting

## 📁 Project Structure

```
backend/
├── src/
│   ├── controllers/
│   │   ├── notes.controllers.js    # Notes CRUD logic
│   │   └── users.controllers.js    # Users CRUD logic
│   ├── models/
│   │   ├── Note.js                 # Note schema
│   │   └── User.js                 # User schema
│   ├── routes/
│   │   ├── notes.js                # Notes endpoints
│   │   └── users.js                # Users endpoints
│   ├── app.js                      # Express app setup
│   ├── database.js                 # MongoDB connection
│   └── index.js                    # Server entry point
└── .env

frontend/
├── src/
│   ├── components/
│   │   ├── CreateNote.jsx          # Create/Edit note form
│   │   ├── CreateUser.jsx          # User management
│   │   ├── Navigation.jsx          # Navigation bar
│   │   └── NotesList.jsx           # Notes list display
│   ├── App.css                     # App styles
│   ├── App.jsx                     # Main app component
│   ├── index.css                   # Global styles
│   └── main.jsx                    # React entry point
├── index.html                      # HTML template
├── vite.config.js                  # Vite configuration
└── eslint.config.js                # ESLint configuration
```

## 🔑 Features

### Notes Management
- **Create Notes**: Add new notes with title, content, author, and date
- **Read Notes**: Display all notes in card format with metadata
- **Update Notes**: Edit existing notes
- **Delete Notes**: Remove notes with confirmation toast
- **Date Selection**: Pick dates using React Datepicker
- **Time Display**: Relative time display using timeago.js

### User Management
- **Create Users**: Add new users with unique usernames
- **List Users**: Display all registered users
- **Delete Users**: Remove users by double-clicking
- **Author Selection**: Select note author from registered users

### UI/UX
- Bootstrap 5 responsive design
- Toast notifications for user actions
- Responsive navigation with mobile menu
- Card-based note display
- Real-time form validation

## 📊 Data Models

### Note Schema
```javascript
{
  title: String,
  content: String (required),
  author: String,
  date: Date (default: now),
  timestamps: true
}
```

### User Schema
```javascript
{
  username: String (required, unique, trimmed),
  timestamps: true
}
```

## 🛣️ API Endpoints

### Notes
- `GET /api/notes` - Get all notes
- `POST /api/notes` - Create new note
- `GET /api/notes/:id` - Get single note
- `PUT /api/notes/:id` - Update note
- `DELETE /api/notes/:id` - Delete note

### Users
- `GET /api/users` - Get all users
- `POST /api/users` - Create new user
- `GET /api/users/:id` - Get single user
- `PUT /api/users/:id` - Update user
- `DELETE /api/users/:id` - Delete user
- `DELETE /api/users` - Delete all users

## 🎯 Routes (Frontend)

- `/` - Notes list view
- `/create` - Create new note
- `/edit/:id` - Edit existing note
- `/user` - User management

## 📝 Environment Variables

Backend `.env`:
```env
MONGODB_URI=mongodb://localhost:27017/mernstack
PORT=4000
```

## 🎨 Key Components

- **CreateNote**: Reusable component for creating/editing notes with form state management
- **NotesList**: Grid display of notes with delete/edit actions
- **CreateUser**: User creation form with live user list
- **Navigation**: Responsive navbar with active route highlighting

## ⚙️ Configuration

- **Backend Port**: 4000
- **Frontend Dev Server**: Vite default (5173)
- **Database**: MongoDB local instance
- **CORS**: Enabled for cross-origin requests

---

**Note**: This is a learning project demonstrating full-stack MERN development with RESTful API design and React hooks.