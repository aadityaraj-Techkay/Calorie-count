# CalTracker

Modern nutrition and weight management application.

## 🚀 Deployment Instructions

### Backend (Render)
1. Create a new **Web Service** on Render.
2. Connect your repository.
3. Set the **Root Directory** to `server`.
4. Set the **Build Command** to `npm install`.
5. Set the **Start Command** to `npm start`.
6. Add the following **Environment Variables**:
   - `MONGO_URI`: Your MongoDB connection string.
   - `JWT_SECRET`: A long random string.
   - `USDA_API_KEY`: Your USDA Food Data Central API key.
   - `CLIENT_URL`: Your Vercel frontend URL (e.g., `https://your-app.vercel.app`).
   - `NODE_ENV`: `production`.

### Frontend (Vercel)
1. Create a new project on Vercel.
2. Connect your repository.
3. Set the **Root Directory** to `client`.
4. Standard build settings (`npm run build`, output `dist`).
5. Add the following **Environment Variable**:
   - `VITE_API_URL`: Your Render backend URL + `/api` (e.g., `https://your-api.onrender.com/api`).

---

A production-ready calorie tracking application built with React, Node.js, Express, and MongoDB. Fetches nutrition data directly from the USDA FoodData Central API.

## Features

- **JWT Authentication**: Secure register and login.
- **USDA Food Search**: Search for real food items and get accurate nutrition info.
- **Precise Logging**: Log food by grams with dynamic calorie calculation.
- **Daily Dashboard**: Monitor your intake vs goal.
- **Weekly Analytics**: Interactive charts showing your 7-day progress.
- **BMR Calculator**: Personalize your daily calorie goals.
- **Caching**: USDA API responses are cached in MongoDB for performance.

## Prerequisites

- Node.js (v16+)
- MongoDB Atlas account or local MongoDB instance
- USDA API Key (Get it free at [FoodData Central](https://fdc.nal.usda.gov/api-key-signup.html))

## Setup Instructions

### 1. Backend Setup
1. Navigate to `/server`.
2. Create a `.env` file based on `.env.example`.
3. Fill in your `MONGO_URI`, `JWT_SECRET`, and `USDA_API_KEY`.
4. Run `npm install`.
5. Run `npm start` (or `npm run dev` for nodemon).

### 2. Frontend Setup
1. Navigate to `/client`.
2. Run `npm install`.
3. Run `npm run dev`.

## Tech Stack

- **Frontend**: React (Vite), React Router, Recharts, Axios, Context API.
- **Backend**: Node.js, Express, Mongoose, JWT, bcrypt, helmet, morgan.
- **Database**: MongoDB.

## API Documentation
A Postman collection is included in the project root for testing.
