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

---

## Getting Started

### 1. Clone & Install

```bash
git clone https://github.com/yourusername/recipes-app.git
cd recipes-app
npm install
```

### 2. Configure Environment

```bash
cp .env.example .env
```

Edit `.env`:
```env
PORT=5000
MONGO_URI=mongodb+srv://user:pass@cluster.mongodb.net/recipes_db
NODE_ENV=development
```

### 3. Run

```bash
# Development (auto-restart)
npm run dev

# Production
npm start
```

Server runs at **http://localhost:5000**

---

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

## Deploying to Render

1. Push code to GitHub
2. Go to [render.com](https://render.com) → New → Web Service
3. Connect GitHub repo
4. Settings:
   - **Build Command**: `npm install`
   - **Start Command**: `node server.js`
5. Add environment variables: `MONGO_URI`, `NODE_ENV=production`
6. Deploy

---

## License
Open source — free to use and modify.
