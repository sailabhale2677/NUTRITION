# Creative Website

This project is a creative website that includes both frontend and backend components, featuring a user authentication system with a login page.

## Project Structure

```
creative-website
├── backend
│   ├── src
│   │   ├── app.js
│   │   ├── controllers
│   │   │   └── authController.js
│   │   ├── routes
│   │   │   └── authRoutes.js
│   │   └── models
│   │       └── user.js
│   ├── package.json
│   └── README.md
├── frontend
│   ├── public
│   │   └── index.html
│   ├── src
│   │   ├── App.js
│   │   ├── components
│   │   │   └── LoginPage.js
│   │   └── styles
│   │       └── main.css
│   ├── package.json
│   └── README.md
└── README.md
```

## Getting Started

### Prerequisites

- Node.js
- npm (Node Package Manager)

### Backend Setup

1. Navigate to the `backend` directory:
   ```
   cd backend
   ```

2. Install dependencies:
   ```
   npm install
   ```

3. Start the backend server:
   ```
   npm start
   ```

### Frontend Setup

1. Navigate to the `frontend` directory:
   ```
   cd frontend
   ```

2. Install dependencies:
   ```
   npm install
   ```

3. Start the frontend application:
   ```
   npm start
   ```

## API Endpoints

- **POST /api/auth/login**: Authenticate a user and return a token.
- **POST /api/auth/register**: Register a new user.

## Usage

Visit the frontend application in your browser to access the login page and interact with the website.