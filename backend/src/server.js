
import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import connectDB from "./config/db.js";
import formRoutes from "./routes/formsRoutes.js";

dotenv.config();
connectDB(); 

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({extended: true}));
app.use("/api/forms", formRoutes);

app.listen(5000, () => {
  console.log("Server running on port 5000");
});
