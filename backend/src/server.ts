import express from "express";
import cors from "cors";
import pollenRoutes from "./routes/pollenRoutes";

const app = express();

app.use(cors());
app.use(express.json());

// routes
app.use("/api", pollenRoutes);

// health check
app.get("/api/health", (req, res) => {
    res.json({ status: "ok" });
});

const PORT = 3001;

app.listen(PORT, () => {
    console.log(`Backend running on port ${PORT}`);
});


