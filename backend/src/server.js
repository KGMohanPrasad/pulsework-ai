import "./config/env.js";
import express from "express";
import taskrouter from "./routes/tasks.js";
import cors from "cors";
import mongoose from "mongoose";
import authRouter from "./routes/auth.js";
import requireAuth from "./middlewares/auth.js";
import aiRouter from "./routes/ai.js"
import aiRateLimiter from "./middlewares/ratelimit.js";
import workspaceRouter from "./routes/workspace.js";
import http from "http";
import { Server } from "socket.io";
import socketAuth from "./sockets/SocketsAuth.js";
import socketHandler from "./sockets/SocketHandler.js";
import workspaceHandler from "./sockets/WorkspaceHandler.js";
import morgan from "morgan";
import logger from "./config/logger.js";

if (!process.env.JWT_SECRET) {
    console.error("Missing required environment variable: JWT_SECRET");
    process.exit(1);
}

const app = express();
const server = http.createServer(app);
const io = new Server(server, { cors: { origin: true } });
app.set("workspaceEvents", workspaceHandler(io));
app.use(
    morgan("combined",{
        stream:{
            write:(message)=>{
                logger.http(message.trim())
            }
        }
    })
)


const PORT = process.env.PORT || 3000;
const MONGO_URI = process.env.MONGO_URI || "mongodb://127.0.0.1:27017/Pulse-Ai";


io.use(socketAuth);
socketHandler(io);
app.use(express.json());
app.use(cors());

app.use((req, res, next) => {
    console.log(req.method, req.path);
    next();
});

app.use("/api/task", requireAuth, taskrouter);
app.use("/api/auth", authRouter);
app.use("/api/ai", requireAuth, aiRateLimiter, aiRouter)
app.use("/api/workspace", requireAuth, workspaceRouter);
mongoose.connect(MONGO_URI) 
    .then(() => {
        console.log("Database Connected");

        server.listen(PORT, () => {
            console.log(`API running at http://localhost:${PORT}`);
        });
    })
    .catch((error) => {
        console.error("Could not start the application:", error.message);
        process.exit(1);
    });

