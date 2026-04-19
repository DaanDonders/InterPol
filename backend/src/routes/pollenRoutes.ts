import express, { Request, Response } from "express";
import cors from "cors";
import { getCurrentTime } from "../testAPI/timeService";


const { getPollen } = require("../services/pollenAPI");
const router = express.Router();

router.use(cors());
router.use(express.json());

router.get("/pollen", async (req, res) => {
  const currentTime = getCurrentTime();
  const data = await getPollen(52.37, 4.89, currentTime);

  res.json(data);
});

export default router;