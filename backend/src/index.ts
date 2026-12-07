import express from 'express';
import cors from 'cors';
import 'dotenv/config';

import { prisma } from './config/prisma.js';
import router from './router/index.js';
import cookieParser from 'cookie-parser';


const app = express();

const port = process.env.PORT || 5000;


app.use(express.json());
app.use(cookieParser())
app.use(cors({
    origin: "http://localhost:5173",
    credentials: true
}))
app.use('/api', router);

app.listen(port, async () => {
    try {
        await prisma.$connect();
        console.log('Đã kết nối PostgreSQL thành công!');
    } catch (error) {
        console.error('Kết nối PostgreSQL thất bại:', error);
    }

    console.log(`Server đang chạy tại http://localhost:${port}`);
});