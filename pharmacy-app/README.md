# ApolloPlus Pharmacy E-Commerce Platform

A modern, full-stack responsive pharmacy e-commerce website built with the MERN stack (MongoDB, Express.js, React.js, Node.js) and Tailwind CSS. 

## Features

- **Frontend:** React + Vite, Tailwind CSS (Glassmorphism, animations), Framer Motion, Zustand, Lucide React icons.
- **Backend:** Node.js + Express, MongoDB + Mongoose, JWT Authentication.
- **Responsive:** Fully optimized for Mobile, Tablet, and Desktop screens.
- **UI/UX:** Premium pharmacy colors (White, Green, Blue), smooth hover effects, sticky header, and toast notifications.

## Folder Structure

```text
pharmacy-app/
├── backend/
│   ├── config/          # MongoDB config
│   ├── controllers/     # API logic (userController, productController)
│   ├── middleware/      # Auth and Error handling middlewares
│   ├── models/          # Mongoose schemas (User, Product, Order)
│   ├── routes/          # Express routers
│   ├── utils/           # Helper functions (generateToken)
│   ├── .env             # Environment variables
│   └── server.js        # Main Express server entry
├── frontend/
│   ├── src/
│   │   ├── components/  # Layout, Header, Footer
│   │   ├── pages/       # HomePage
│   │   ├── App.jsx      # React Router config
│   │   ├── index.css    # Tailwind CSS imports and utility classes
│   │   └── main.jsx     # React DOM render
│   ├── tailwind.config.js
│   ├── postcss.config.js
│   └── package.json
└── README.md
```

## Environment Variables

### Backend (`backend/.env`)
```env
NODE_ENV=development
PORT=5000
MONGO_URI=mongodb://localhost:27017/pharmacy
JWT_SECRET=supersecret123456
```

## Installation & Setup

1. **Clone/Download the repository** and navigate to `pharmacy-app`.
2. **Start Backend Server:**
   ```bash
   cd backend
   npm install
   npm run server (or node server.js)
   ```
   *Make sure you have MongoDB running locally or replace the MONGO_URI with an Atlas connection string.*

3. **Start Frontend Server:**
   ```bash
   cd frontend
   npm install
   npm run dev
   ```
4. Visit `http://localhost:5173` to view the beautiful app!

## Deployment Guide (Render + Vercel)

### Backend on Render
1. Go to [Render.com](https://render.com) and create a New Web Service.
2. Connect your GitHub repository (ensure your root directory is set to `backend`).
3. Build Command: `npm install`
4. Start Command: `node server.js`
5. Add your Environment Variables (MONGO_URI, JWT_SECRET, NODE_ENV=production).
6. Click Deploy.

### Frontend on Vercel
1. Go to [Vercel.com](https://vercel.com) and import your GitHub repository.
2. Set the Root Directory to `frontend`.
3. Framework Preset: `Vite`.
4. Build Command: `npm run build`
5. Output Directory: `dist`
6. Click Deploy.

## Sample Product Data

You can seed the MongoDB database with these sample medicines:

```json
[
  {
    "name": "Shelcal 500 Calcium",
    "image": "https://cdn-icons-png.flaticon.com/512/883/883407.png",
    "description": "Calcium and Vitamin D3 supplement for bone health.",
    "brand": "Shelcal",
    "category": "Medicines",
    "price": 12.99,
    "countInStock": 100,
    "rating": 4.5,
    "numReviews": 12
  },
  {
    "name": "Revital H Daily Health",
    "image": "https://cdn-icons-png.flaticon.com/512/2804/2804910.png",
    "description": "Daily multivitamin supplement for energy and immunity.",
    "brand": "Sun Pharma",
    "category": "Vitamins",
    "price": 18.50,
    "countInStock": 50,
    "rating": 4.8,
    "numReviews": 8
  }
]
```
