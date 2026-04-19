import express, { Request, Response } from "express";
import cors from "cors";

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



app.get("/pollen", async (req, res) => {
    const currentTime = getCurrentTime();
    const data = await getPollen(52.37, 4.89, currentTime);

    res.json(data);
});


function getCurrentTime() {
    const currentTime = new Date().toISOString().slice(0, 16);
    console.log(currentTime);
    return currentTime;
}