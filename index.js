import express from 'express';
import { config } from "dotenv";
import cookieParser from 'cookie-parser';
import cors from 'cors';
import dbconnect from './src/config/db.js';
import authRouter from './src/routes/auth.routers.js';
import userRouter from './src/routes/user.routes.js';
import todoRouter from './src/routes/todo.routes.js';

config();

const app = express();
const port = process.env.PORT || 5000;
const frontend_url = process.env.FRONTEND_URL;

// Middleware
app.use(cookieParser());
app.use(cors({
    origin: frontend_url,
    credentials: true
}));
app.use(express.json());


app.use('/api/auth', authRouter)
app.use('/api/user', userRouter)
app.use('/api/todo', todoRouter)

// Connect DB and start server
dbconnect()
    .then(() => {
        app.listen(port, () => {
            console.log(`Server is running on http://localhost:${port}`);
        });
    })
    .catch((err) => {
        console.error("Database connection failed:", err);
        process.exit(1);
    });
