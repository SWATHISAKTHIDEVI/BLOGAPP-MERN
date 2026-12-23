
# BlogApp - MERN Stack Web Application

## Project Overview

BlogApp is a web-based blogging application developed using the MERN Stack (MongoDB, Express.js, React.js, and Node.js).

This application allows users to create, view, search, edit, and manage blog posts through a simple and attractive user interface.

## Technologies Used

### Frontend
- React.js
- HTML
- CSS
- JavaScript
- Axios
- React Router DOM

### Backend
- Node.js
- Express.js
- REST API

### Database
- MongoDB Atlas
- Mongoose

## Features

- Create new blog posts.
- View all published blogs.
- View complete blog content.
- Search blogs by title or content.
- Edit existing blog posts.
- Delete blog posts.
- Add blog image URLs.
- Store blog information in MongoDB Atlas.
- Responsive and attractive user interface.

## Project Folder Structure

```text
BlogApp/
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── services/
│   │   ├── App.jsx
│   │   └── App.css
│   └── package.json
│
├── backend/
│   ├── controllers/
│   ├── models/
│   ├── routes/
│   ├── server.js
│   └── package.json
│
└── README.md
```

## Installation and Setup

### 1. Clone the Repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

### 2. Install Backend Dependencies

```bash
cd backend
npm install
```

Create a `.env` file inside the backend folder:

```env
PORT=5000
MONGO_URI=YOUR_MONGODB_CONNECTION_STRING
```

### 3. Run the Backend

```bash
npm start
```

### 4. Install Frontend Dependencies

Open another terminal:

```bash
cd frontend
npm install
```

### 5. Run the Frontend

```bash
npm run dev
```

Open the local URL displayed in your terminal.

## Database

MongoDB Atlas is used to store blog information, including:
- Blog title
- Author name
- Category
- Blog content
- Image URL
- Created date

## Project Objective

The main objective of this project is to develop a user-friendly blogging platform and understand full-stack web development using the MERN technology stack.

## Future Enhancements

- User authentication and authorization.
- User profile management.
- Blog comments and likes.
- Image uploading functionality.
- Blog categories and filtering.

## Developed By

**Project Name:** BlogApp

**Technology:** MERN Stack

**Project Type:** Web Application / Internship Project
