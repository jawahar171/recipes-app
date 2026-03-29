# 🍴 Recipes API

A complete RESTful CRUD API for managing recipes, built with **Node.js**, **Express.js**, and **Mongoose (MongoDB)**. Follows the **MVC pattern**.

## Live API
Deployed on Render: [your-app.onrender.com](#)

---

## Tech Stack

| Layer        | Technology |
|--------------|------------|
| Runtime      | Node.js    |
| Framework    | Express.js |
| Database     | MongoDB Atlas via Mongoose |
| Validation   | express-validator |
| Logging      | Morgan     |
| Dev Tool     | Nodemon    |

---

## Project Structure (MVC Pattern)

```
recipes-app/
├── config/
│   └── db.js                  ← MongoDB connection
├── models/
│   └── Recipe.js              ← Mongoose schema (MODEL)
├── controllers/
│   └── recipeController.js    ← Business logic (CONTROLLER)
├── routes/
│   └── recipeRoutes.js        ← Route definitions (VIEW layer bridge)
├── middleware/
│   ├── validate.js            ← Request validation
│   └── errorHandler.js        ← Global error handler
├── server.js                  ← Entry point
├── .env.example               ← Environment variable template
├── package.json
└── README.md
```
## API Endpoints

| Method | Endpoint            | Description           |
|--------|---------------------|-----------------------|
| GET    | `/`                 | Health check          |
| POST   | `/api/recipes`      | Create a recipe       |
| GET    | `/api/recipes`      | Get all recipes       |
| GET    | `/api/recipes/:id`  | Get recipe by ID      |
| PUT    | `/api/recipes/:id`  | Update recipe by ID   |
| DELETE | `/api/recipes/:id`  | Delete recipe by ID   |

### Query Parameters (GET /api/recipes)
| Param         | Example              | Description |
|---------------|----------------------|-------------|
| `search`      | `?search=pasta`      | Search by title |
| `category`    | `?category=Dinner`   | Filter by category |
| `difficulty`  | `?difficulty=Easy`   | Filter by difficulty |
| `cuisine`     | `?cuisine=Italian`   | Filter by cuisine |
| `isVegetarian`| `?isVegetarian=true` | Vegetarian only |
| `page`        | `?page=2`            | Page number |
| `limit`       | `?limit=5`           | Results per page |
| `sortBy`      | `?sortBy=title`      | Sort field |
| `order`       | `?order=asc`         | Sort direction |

---
