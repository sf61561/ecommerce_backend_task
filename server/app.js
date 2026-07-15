import express from 'express'
import pool from './config/db.js';
import userRoutes from './routes/userRoutes.js';
import productRoutes from './routes/productRoutes.js';
import categoryRoutes from './routes/categoryRoutes.js';
import orderRoutes from './routes/orderRoutes.js';
import paymentRoutes from './routes/paymentRoutes.js';
import webhookRoutes from './routes/webhookRoutes.js';
import callbackRoutes from './routes/callbackRoutes.js';
import cors from "cors";
import cookieParser from 'cookie-parser';

const app = express()

app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  })
);

app.use("/webhooks", webhookRoutes);

app.use(express.json())
app.use(cookieParser());

app.use('/api', userRoutes)
app.use('/api', productRoutes)
app.use('/api', categoryRoutes)
app.use('/api', orderRoutes)
app.use('/api',paymentRoutes)
app.use('/api',callbackRoutes)

export default app