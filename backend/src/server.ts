import express, { Request, Response } from "express";
import cors from "cors";
import pollenRoutes from "./routes/pollenRoutes";
import { getPollen } from "./modules/pollen/pollen.controller";

const app = express();

app.use(cors());
app.use(express.json());

app.get("/api/health", (req: Request, res: Response) => {
    res.json({ status: "ok" });
});
app.use("/api", pollenRoutes);
app.get("/pollen", getPollen);

const PORT = 3001;

app.listen(PORT, () => {
    console.log(`Backend running on port ${PORT}`);
});



