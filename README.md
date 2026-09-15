# ShopKart E-Commerce Backend

Backend API for the ShopKart e-commerce application, built with Node.js, Express.js, MongoDB, and JWT authentication.

## Features

* User registration and login
* JWT-based authentication
* Product management APIs
* Shopping cart APIs
* Order creation and management
* User order history
* Password hashing with bcryptjs
* MongoDB database integration

## Tech Stack

* Node.js
* Express.js
* MongoDB
* Mongoose
* JWT
* bcryptjs

## Project Structure

```text
backend/
├── middleware/
├── models/
├── routes/
├── server.js
├── package.json
└── README.md
```

## Installation

Clone the repository and open the backend folder:

```bash
cd backend
npm install
```

## Environment

Make sure MongoDB is running locally.

The application uses:

```text
mongodb://127.0.0.1:27017/ecommerce
```

The backend runs on:

```text
http://localhost:5000
```

## Run the Server

```bash
node server.js
```

Or:

```bash
npm start
```

## API Routes

| Method | Route             | Description       |
| ------ | ----------------- | ----------------- |
| GET    | `/products`       | Get products      |
| POST   | `/users/register` | Register a user   |
| POST   | `/users/login`    | Login user        |
| GET    | `/cart`           | Get user's cart   |
| POST   | `/cart`           | Add item to cart  |
| POST   | `/orders`         | Create an order   |
| GET    | `/orders`         | Get user's orders |

## Database

The project uses MongoDB with Mongoose for storing:

* Users
* Products
* Cart items
* Orders

## Authentication

User authentication is implemented using JSON Web Tokens (JWT). Protected routes require a valid authentication token.

## Author

Muskantiwari-100
