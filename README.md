# Books Backend API

A RESTful API for managing a library of books, built with Node.js, Express, and MongoDB.

## Tech Stack

- Node.js
- Express
- MongoDB
- Mongoose

## Getting Started

### Prerequisites

- Node.js installed
- MongoDB Atlas account or local MongoDB instance

### Installation

```bash
npm install
```

### Environment Variables

Create a `config.env` file in the root directory with the following:

```
PORT=3000
DB=mongodb+srv://<USERNAME>:<PASSWORD>@cluster0.mongodb.net/<DB_NAME>
PASSWORD=yourpassword
```

### Running the Server

```bash
npm start
```

## API Endpoints

### Books

| Method | Endpoint                 | Description                             |
| ------ | ------------------------ | --------------------------------------- |
| GET    | /api/v1/books            | Get all books                           |
| GET    | /api/v1/books/:id        | Get a single book                       |
| POST   | /api/v1/books            | Create a new book                       |
| PATCH  | /api/v1/books/:id        | Update a book                           |
| DELETE | /api/v1/books/:id        | Delete a book                           |
| GET    | /api/v1/books/book-stats | Get aggregated book statistics by genre |

## Query Features

The `GET /api/v1/books` endpoint supports the following query parameters:

### Filtering

```
GET /api/v1/books?genre=technology
GET /api/v1/books?price[gte]=20&price[lte]=50
GET /api/v1/books?ratingsAverage[gte]=4.5
```

### Sorting

```
GET /api/v1/books?sort=price
GET /api/v1/books?sort=-ratingsAverage,price
```

### Field Limiting

```
GET /api/v1/books?fields=name,price,author
```

### Pagination

```
GET /api/v1/books?page=2&limit=5
```

## Book Stats

`GET /api/v1/books/book-stats` returns statistics grouped by genre, including average price, min/max price, average rating, and total ratings. Only books with a rating of 4.0 or above are included.

## Data Model

| Field           | Type    | Required            |
| --------------- | ------- | ------------------- |
| name            | String  | Yes                 |
| author          | String  | Yes                 |
| genre           | String  | Yes                 |
| price           | Number  | No                  |
| pages           | Number  | No                  |
| ratingsAverage  | Number  | No                  |
| ratingsQuantity | Number  | No                  |
| publishedYear   | Number  | No                  |
| publisher       | String  | No                  |
| featured        | Boolean | No                  |
| summary         | String  | No                  |
| secretBook      | Boolean | No (default: false) |
