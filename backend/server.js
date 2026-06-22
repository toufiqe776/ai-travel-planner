import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import dotenv from 'dotenv';
import tripRoutes from './routes/trips.js'; // Ensure the .js extension

dotenv.config();
const app = express();

// Middleware configuration
app.use(cors());
app.use(express.json());

// Base Health Check Route
app.get('/', (req, res) => res.send('AI Travel Planner API is running smoothly...'));

// API Routes Wireframe
app.use('/api/trips', tripRoutes);

// Database connection pipeline
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log('🚀 MongoDB Connected Successfully via ES6 Modules'))
  .catch(err => console.error('❌ MongoDB Connection Error:', err.message));

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🔥 Server successfully running on port ${PORT}`));