# Backend README.md

# Creative Website Backend

This is the backend component of the Creative Website project. It is built using Node.js and Express, providing RESTful API endpoints for user authentication.

## Setup Instructions

1. **Clone the repository:**
   ```
   git clone <repository-url>
   cd creative-website/backend
   ```

2. **Install dependencies:**
   ```
   npm install
   ```

3. **Environment Variables:**
   Create a `.env` file in the root of the backend directory and add the following variables:
   ```
   PORT=5000
   MONGODB_URI=<your-mongodb-uri>
   JWT_SECRET=<your-jwt-secret>
   ```

4. **Start the server:**
   ```
   npm start
   ```

## API Endpoints

### Authentication

- **POST /api/auth/login**
  - Description: Logs in a user.
  - Request Body: 
    ```json
    {
      "email": "user@example.com",
      "password": "yourpassword"
    }
    ```

- **POST /api/auth/register**
  - Description: Registers a new user.
  - Request Body: 
    ```json
    {
      "name": "User Name",
      "email": "user@example.com",
      "password": "yourpassword"
    }
    ```

## Folder Structure

- **src/**: Contains the source code for the backend application.
  - **app.js**: Entry point of the application.
  - **controllers/**: Contains the authentication logic.
  - **routes/**: Defines the API routes.
  - **models/**: Contains the database models.

## License

This project is licensed under the MIT License.