# QuizByte: A Comprehensive Quiz Management System 
QuizByte is a robust quiz management system designed to facilitate the creation, management, and execution of quizzes for educational institutions. The system consists of a backend API built with Node.js and Express.js, and a frontend application built with React. It provides features for faculty members to create and manage quizzes, and for students to access and take quizzes.

## Features
- Quiz Creation: Faculty members can create quizzes with multiple questions and options.
- Quiz Management: Faculty members can manage quizzes, including editing and deleting quizzes.
- Student Access: Students can access and take quizzes, with the ability to submit answers and view results.
- Authentication: The system includes authentication features for faculty members and students, with password hashing and JSON Web Token (JWT) generation.
- Authorization: The system includes authorization features to restrict access to certain routes and functionality.

## Tech Stack
### Backend:
- Node.js
- Express.js
- MongoDB
- Mongoose
- Bcrypt
- JsonWebToken
### Frontend:
- React
- React Router DOM
### Database:
- MongoDB

## Installation
To install the project, follow these steps:

- Clone the repository using git clone.
- Install the dependencies using npm install or yarn install.
- Start the backend server using npm start or yarn start.
- Start the frontend application using npm start or yarn start in the frontend directory.

## Usage
To use the system, follow these steps:

- Register as a faculty member or student using the registration form.
- Log in to the system using the login form.
- Faculty members can create and manage quizzes using the quiz management interface.
- Students can access and take quizzes using the quiz interface.

## Project Structure
```text
backend
├── config
├── controllers
├── models
├── routes
├── server.js
frontend
├── quizbyte-app
    ├── public
    ├── src
        ├── components
        ├── containers
        ├── index.js
        ├── App.js
package.json
README.md
```

## Contributing
To contribute to the project, please follow these steps:

- Fork the repository using git fork.
- Create a new branch using git branch.
- Make changes to the code and commit them using git commit.
- Push the changes to the remote repository using git push.
- Create a pull request to merge the changes into the main branch.

## Thanks Message
This project was built with love and care by the QuizByte team. We hope you find it useful and enjoyable to use. 
