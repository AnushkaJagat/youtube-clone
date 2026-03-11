# YouTube Clone – MERN Stack

## Project Description

This project is a YouTube Clone built using the MERN Stack (MongoDB, Express.js, React.js, Node.js).
The application allows users to register, log in, create channels, upload videos, manage videos, and interact through comments.

The goal of the project is to demonstrate full-stack development using REST APIs, authentication, and database operations.

# Tech Stack

Frontend
React.js
React Router
Axios
CSS

Backend
Node.js
Express.js

Database
MongoDB
MongoDB Compass

Authentication
JWT (JSON Web Token)

# Features Implemented

## 1. User Authentication

Users can register and log in.
Registration requires:
* Username
* Email
* Password

After login:
* Username appears in the header
* Logout functionality is available

Authentication is implemented using JWT tokens.

# 2. Home Page

The home page displays all videos stored in the database.
Features:
* Video grid layout
* Search videos
* Filter videos by category
* Click video to open video page

# 3. Channel Creation

A user can create a channel after logging in.
Channel creation includes:
* Channel name
* Channel handle

When the user clicks their profile:
* If a channel exists → open channel page
* If no channel exists → open create channel page

# 4. Channel Page

The channel page displays:
* Channel banner
* Channel avatar
* Channel name and handle
* Upload video button
* Channel video grid

# 5. Video Management (CRUD)

Users can manage their videos from the channel page.
Supported operations:
* Create
Upload new videos
* Read
Display all videos belonging to the channel
* Update
Edit video title
* Delete
Remove videos

# 6. Comments System

Users can interact with videos using comments.
Features:
* Add comments
* Delete comments

All comments are stored in the MongoDB database.

# Database Setup

MongoDB is used for storing application data.

## Using MongoDB Compass

Import the JSON files located in:
id="cmd08"
database-exports/

Collections included:
* users
* channels
* videos
* comments

This allows evaluators to test the application with preloaded data.

# API Endpoints

Users
id="api01"
POST /api/users/register
POST /api/users/login

Videos
id="api02"
GET /api/videos
POST /api/videos
PUT /api/videos/:id
DELETE /api/videos/:id

Channels
id="api03"
POST /api/channels
GET /api/channels/:id
GET /api/channels/user/:userId

Comments
id="api04"
POST /api/comments
PUT /api/comments/:id
DELETE /api/comments/:id

# Future Improvements

Possible enhancements:

* Video file uploads
* Like / Dislike system
* Subscribe to channels
* Video recommendations
* Pagination

# Conclusion

This project demonstrates a complete MERN stack application with authentication, video management, and comment interaction.
It replicates the basic structure and functionality of YouTube while showcasing full-stack development concepts.

# Commits

Update project documentation

# GitHub Repository link - 

# Author
Anushka Jagat
