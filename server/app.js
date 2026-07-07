import express from 'express'
import pool from './config/db.js';
import userRoutes from './routes/userRoutes.js';
import cors from "cors";

const app = express()

app.use(cors());
app.use(express.json())

app.use('/api', userRoutes)

export default app