import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";
import cors from "cors";
import costumeRoutes from "./routes/costumeRoutes.js";
import path from "path";

dotenv.config();
const app = express();
app.use(cors());
app.use(express.json());
app.use("/assets", express.static(path.join(path.resolve(), "assets")));

mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB Connected"))
  .catch((err) => console.log(err));

app.use("/api/costumes", costumeRoutes);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
