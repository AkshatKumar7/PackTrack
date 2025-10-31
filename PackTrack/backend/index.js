import express from "express";
const app = express();
import cors from "cors";
import dotenv from "dotenv";
import itemRoutes from "./routes/item.routes.js";
import { clerkMiddleware, requireAuth } from '@clerk/express'
import { protectRoute } from "./middlewares/auth.js";

dotenv.config();

app.use(
    cors({
        origin: process.env.FRONTEND_URL,
        credentials: true,
    })
);
app.use(express.json());

app.use(clerkMiddleware())
app.use(protectRoute);

app.use("/api/items", itemRoutes);


app.listen(process.env.PORT, () => {
    console.log(`Server is running on port ${process.env.PORT}`);
})