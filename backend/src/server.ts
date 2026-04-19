import express, { Request, Response } from "express";
import cors from "cors";

const { getWeather } = require("./Services/PollenAPI");
const { getPollen } = require("./Services/PollenAPI");
const app = express();

app.use(cors());
app.use(express.json());

app.get("/api/health", (req: Request, res: Response) => {
    res.json({ status: "ok" });
});

const PORT = 3001;
app.listen(PORT, () => {
    console.log(`Backend running on port ${PORT}`);
});




app.get("/weather", async (req, res) => {
    const data = await getWeather(52.37, 4.89);
    res.json(data);
});

app.get("/pollen", async (req, res) => {
    const data = await getPollen(52.37, 4.89);
    res.json(data);
});

