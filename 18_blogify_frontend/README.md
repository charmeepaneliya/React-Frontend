


# Blogify — Blog Management Platform

Blogify is a full-stack blog management application where users can create, explore, and manage blog posts. It includes user authentication and an admin interface for managing users.

---

## Live Demo

https://react-frontend-blogify.vercel.app/

---

## Features

### User
- Register and log in to an account
- View and update profile information
- Browse available blogs
- Create, update, and delete personal blog posts
- View personal blog posts

### Admin
- View registered users
- Manage user records
- Manage blog content

## Tech Stack

**Frontend**
- React
- React Router
- React Bootstrap
- Axios
- JavaScript
- HTML and CSS

**Backend**
- Node.js
- Express.js
- MongoDB
- JWT Authentication

## Project Structure

```text
18_blogify_frontend/
├── public/
├── src/
│   ├── api/
│   │   ├── userAxios.js
│   │   └── blogAxios.js
│   ├── components/
│   │   ├── Blog.jsx
│   │   ├── AddBlog.jsx
│   │   ├── UpdateBlog.jsx
│   │   └── User.jsx
│   ├── pages/
│   │   ├── Login.jsx
│   │   ├── Register.jsx
│   │   └── Profile.jsx
│   ├── routes/
│   │   └── MainLayout.jsx
│   ├── App.jsx
│   └── main.jsx
├── .env
├── package.json
└── README.md
```

*The structure above is illustrative; update it to match your current files.*

## Getting Started

### Prerequisites

Make sure you have installed:
- Node.js and npm
- Git

### Installation

1. Clone the repository:

   ```bash
   git clone https://github.com/charmeepaneliya/React-Frontend.git
   ```

2. Navigate to the Blogify frontend folder:

   ```bash
   cd React-Frontend/18_blogify_frontend
   ```

3. Install dependencies:

   ```bash
   npm install
   ```

4. Create a `.env` file in the project root and configure the backend URL:

   ```env
   VITE_BASE_URL=https://nodejs-backend-3.onrender.com
   ```

5. Start the development server:

   ```bash
   npm run dev
   ```

6. Open the local URL shown in your terminal.

## Backend

Blogify uses a Node.js and Express.js backend with MongoDB.

[Backend Repository](https://github.com/charmeepaneliya/Nodejs-backend/tree/main/13_BLOGIFY)

## Developer

**Charmee Paneliya**  
M.Sc. IT Student | Full Stack Development Learner

- [GitHub](https://github.com/charmeepaneliya)
- [LinkedIn](https://www.linkedin.com/in/charmee-paneliya-19552538a/)

> Building, learning, and growing as a developer every day.

---

## License

This project was developed for learning and practice purposes.

