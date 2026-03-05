# Calorie Tracker Full-Stack Application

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
