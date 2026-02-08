import express from "express";
import cors from "cors";
import convertRoutes from "./routes/convertRoutes.js";

const app = express();

app.use(cors());
app.use(express.json()); 

app.use("/api", convertRoutes);

app.get("/health", (req, res) => {
  res.send("API is working");
});

export default app;
