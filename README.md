# Personal Portfolio Management API — Assignment 2

**Name:** Yerketay Zhanserik
**Group:** SE-2513

## Objective

A backend application on Node.js that manages portfolio profiles.

The server runs on http://localhost:3000

## Project structure

```
portfolio-api/
├── app.js                            — server, middleware order, 404 and error handler
├── routes/profileRoutes.js           — addresses
├── controllers/profileController.js  — takes the request, sends the response
├── models/profileModel.js            — data (JavaScript array)
├── middleware/logger.js              — prints every request
├── middleware/validateProfile.js     — checks the data
└── postman/                          — Postman collection
```

## API endpoints

| Method | Endpoint | Description | Success | Errors |
|---|---|---|---|---|
| GET | `/api/profiles` | Get all profiles | 200 | |
| GET | `/api/profiles/:id` | Get one profile | 200 | 404 |
| POST | `/api/profiles` | Create a profile | 201 | 400 |
| PUT | `/api/profiles/:id` | Update a profile | 200 | 400, 404 |
| DELETE | `/api/profiles/:id` | Delete a profile | 200 | 404 |

Example body for POST and PUT:

```json
{
  "name": "Dana Omarova",
  "email": "dana@example.com",
  "title": "UI Designer",
  "bio": "I design mobile apps.",
  "skills": ["Figma"]
}
```

`name`, `email`, `title` and `bio` are required. `skills` is optional. The server creates `id`.

---

## Step 1 — Creating the project

The project was created with `npm init -y`, and Express was installed with `npm install express`.

![Step 1](screenshots/01-setup.jpg)

## Step 2 — Express server

`app.js` starts the server on port 3000 (command: `npm start`). `express.json()` reads JSON from the request and puts it into `req.body`.

![Step 2](screenshots/02-server.jpg)

## Step 3 — MVC structure

- **Model** stores the profiles in an array and changes them. It does not know about `req` and `res`.
- **Controller** reads the request, calls the model and sends the status and JSON.
- **View** is not needed, because the API returns JSON.

A request goes this way: `app.js → route → validation → controller → model → JSON response`.

## Step 4 — Modular routing

All profile routes are in `routes/profileRoutes.js` and use `express.Router()`. In `app.js` they are connected with `app.use('/api/profiles', profileRoutes)`.

The folders for Step 3 are on the left, the routes are on the right:

![Steps 3 and 4](screenshots/03-mvc-routes.jpg)

## Step 5 — CRUD operations

All 10 requests were sent in Postman, with correct and incorrect data. Every request returned the expected status:

![All requests](screenshots/04-all-requests.jpg)

Creating a profile returns 201 and the new profile with its `id`:

![POST 201](screenshots/05-post-201.jpg)

## Step 6 — Middleware and error handling

- `logger` prints the method and address of every request.
- `validateProfile` runs before the controller in POST and PUT. If a field is missing, it returns 400.
- The 404 handler is after all routes, so it works only when no route matched.
- The error handler is the last one in `app.js` and has 4 parameters: `err, req, res, next`.
- `/api/test-error` breaks on purpose, to show the 500 response.

If the name is missing, the server returns 400 and explains the problem:

![POST 400](screenshots/06-post-400.jpg)

## Summary

The project is divided into parts: setup, model, controller, middleware, routes with `app.js`, and the report. Each part has its own commit. Profiles are stored in memory, so new profiles disappear after the server restarts.

## Reflection

In my first assignment the HTML was inside a JS file and I got lost in it. This project was easier to read, because there is no HTML and every file has one job. Before this I mixed up `req` and `res`, I even wrote `req.send` once. Now I remember it like this: `req` is what came to the server, `res` is what I send back. I still need more practice writing routes without looking at examples.

Be fun!
