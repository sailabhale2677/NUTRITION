<<<<<<< HEAD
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
=======
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Nutrition Animation</title>
    <style>
        @import url('https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;600&display=swap');
        
        * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
        }
        
        body {
            font-family: 'Poppins', sans-serif;
            background: linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%);
            min-height: 100vh;
            display: flex;
            justify-content: center;
            align-items: center;
            color: #333;
        }
        
        .container {
            background-color: white;
            border-radius: 20px;
            box-shadow: 0 15px 30px rgba(0, 0, 0, 0.1);
            width: 90%;
            max-width: 800px;
            padding: 40px;
            text-align: center;
        }
        
        .logo {
            margin-bottom: 30px;
        }
        
        .logo-circle {
            width: 100px;
            height: 100px;
            background: linear-gradient(135deg, #43cea2 0%, #185a9d 100%);
            border-radius: 50%;
            margin: 0 auto;
            display: flex;
            justify-content: center;
            align-items: center;
            box-shadow: 0 8px 15px rgba(67, 206, 162, 0.3);
        }
        
        .logo-icon {
            color: white;
            font-size: 40px;
            font-weight: bold;
        }
        
        h1 {
            font-weight: 600;
            margin-bottom: 30px;
            color: #2c3e50;
        }
        
        .animation-container {
            height: 80px;
            overflow: hidden;
            margin: 30px 0;
            position: relative;
        }
        
        .animated-text {
            font-size: 28px;
            font-weight: 600;
            color: #43cea2;
            position: absolute;
            width: 100%;
            height: 100%;
            margin: 0;
            line-height: 80px;
            text-align: center;
            opacity: 0;
            transform: translateY(20px);
            animation: textAnimation 18s infinite;
        }
        
        .animated-text:nth-child(1) { animation-delay: 0s; }
        .animated-text:nth-child(2) { animation-delay: 3s; }
        .animated-text:nth-child(3) { animation-delay: 6s; }
        .animated-text:nth-child(4) { animation-delay: 9s; }
        .animated-text:nth-child(5) { animation-delay: 12s; }
        .animated-text:nth-child(6) { animation-delay: 15s; }
        
        @keyframes textAnimation {
            0% { opacity: 0; transform: translateY(20px); }
            5% { opacity: 1; transform: translateY(0); }
            15% { opacity: 1; transform: translateY(0); }
            20% { opacity: 0; transform: translateY(-20px); }
            100% { opacity: 0; transform: translateY(-20px); }
        }
        
        .features {
            display: flex;
            flex-wrap: wrap;
            justify-content: center;
            gap: 20px;
            margin-top: 40px;
        }
        
        .feature {
            background: #f8f9fa;
            border-radius: 15px;
            padding: 20px;
            width: 200px;
            transition: transform 0.3s, box-shadow 0.3s;
        }
        
        .feature:hover {
            transform: translateY(-5px);
            box-shadow: 0 10px 20px rgba(0, 0, 0, 0.1);
        }
        
        .feature-icon {
            font-size: 30px;
            margin-bottom: 15px;
            color: #43cea2;
        }
        
        .feature-title {
            font-weight: 600;
            margin-bottom: 10px;
            color: #2c3e50;
        }
        
        .footer {
            margin-top: 40px;
            color: #7f8c8d;
            font-size: 14px;
        }
    </style>
</head>
<body>
    <div class="container">
        <div class="logo">
            <div class="logo-circle">
                <div class="logo-icon">N</div>
            </div>
        </div>
        
        <h1>Transform Your Health With</h1>
        
        <div class="animation-container">
            <p class="animated-text">Balanced Nutrition</p>
            <p class="animated-text">Healthy Eating</p>
            <p class="animated-text">Personalized Plans</p>
            <p class="animated-text">Macro Tracking</p>
            <p class="animated-text">Diet Analysis</p>
            <p class="animated-text">Wellness Goals</p>
        </div>
        
        <div class="features">
            <div class="feature">
                <div class="feature-icon">📊</div>
                <div class="feature-title">Track Calories</div>
                <p>Monitor your daily intake</p>
            </div>
            <div class="feature">
                <div class="feature-icon">🥗</div>
                <div class="feature-title">Meal Plans</div>
                <p>Customized to your goals</p>
            </div>
            <div class="feature">
                <div class="feature-icon">📱</div>
                <div class="feature-title">Mobile App</div>
                <p>Track on the go</p>
            </div>
        </div>
        
        <div class="footer">
            <p>Start your journey to better health today</p>
        </div>
    </div>
</body>
</html>
>>>>>>> db8f675cf52ba0d2e0d3cac27772b9fa06701f98
