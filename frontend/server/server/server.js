import express from "express";
import dotenv from "dotenv";
import mongoose from "mongoose";
import cors from "cors";
import { createServer } from "http";
import { Server } from "socket.io";

import authRoutes from "./routes/authRoutes.js";
import ideaRoutes from "./routes/ideaRoutes.js";
import { setupSockets } from "./socket.js";

dotenv.config();
const app = express();
const httpServer = createServer(app);
const io = new Server(httpServer, { cors: { origin: "*" } });

app.use(cors());
app.use(express.json());

// Routes
app.use("/api/auth", authRoutes);
app.use("/api/ideas", ideaRoutes);

// Socket.IO
setupSockets(io);

// DB + Server start
mongoose.connect(process.env.MONGO_URI)
  .then(() => httpServer.listen(process.env.PORT || 5000, () => {
    console.log("Server running on port 5000");
  }))
  .catch(err => console.error(err));
