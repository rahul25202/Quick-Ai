import express from 'express';
import cors from 'cors';
import 'dotenv/config';
import http from 'http'; // ✅ Import HTTP to control server-level settings

import { clerkMiddleware, requireAuth } from '@clerk/express';
import aiRouter from './routes/aiRoutes.js';
import connectCloudinary from './configs/cloudinary.js';
import userRouter from './routes/userRoutes.js';

const app = express();

await connectCloudinary();

app.use(cors());
app.use(express.json());
app.use(clerkMiddleware());

app.get('/', (req, res) => res.send('Server is Live!'));

app.use(requireAuth()); // Apply auth to all routes below

app.use('/api/ai', aiRouter);
app.use('/api/user', userRouter);

// 🔧 Setup server with extended timeout
const PORT = process.env.PORT || 3000;

// ✅ Create server manually to control timeout
const server = http.createServer(app);

// ✅ Set timeout to 10 minutes (600000 ms)
server.setTimeout(10 * 60 * 1000); // adjust if needed

server.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
