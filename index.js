import express from "express";
import dotenv from "dotenv";
import cors from "cors";

import { dbConnection } from "./src/db/connection.js";
import userRoutes from "./src/modules/users/user.routes.js";
import noteRoutes from "./src/modules/notes/note.routes.js";

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

app.use("/users", userRoutes);
app.use("/notes", noteRoutes);

await dbConnection();

app.listen(process.env.PORT, () => {
  console.log("Server Running");
});