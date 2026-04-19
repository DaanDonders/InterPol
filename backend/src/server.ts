import express, { Request, Response } from "express";
import cors from "cors";
import pollenRoutes from "./routes/pollenRoutes";
//const { getPollen } = require("./Services/PollenAPI");
const app = express();

app.use(cors());
app.use(express.json());

app.get("/api/health", (req: Request, res: Response) => {
    res.json({ status: "ok" });
});
app.use("/api", pollenRoutes);
const PORT = 3001;
app.listen(PORT, () => {
    console.log(`Backend running on port ${PORT}`);
});



