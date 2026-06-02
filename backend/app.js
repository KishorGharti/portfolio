import express from "express";

import contactRoutes from "./routes/contact.routes.js";

import { errorMiddleware } from "./middleware/error.middleware.js";
import cors from "cors";


const app = express();

app.use(express.json());

app.use(cors());

app.use("/api/contact", contactRoutes);

app.use(errorMiddleware);

export default app;