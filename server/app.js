import express from 'express'
import pool from './config/db.js';
import userRoutes from './routes/userRoutes.js';
import productRoutes from './routes/productRoutes.js';
import categoryRoutes from './routes/categoryRoutes.js';
import cors from "cors";
import cookieParser from 'cookie-parser';

const app = express()

app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  })
);
app.use(express.json())
app.use(cookieParser());

app.use('/api', userRoutes)
app.use('/api', productRoutes)
app.use('/api', categoryRoutes)

export default app