import express, { Request, Response } from "express";
import cors from "cors";
import { getCurrentTime } from "../system/time";
import { getLocationFromIP } from "../system/location";

const { getPollen } = require("../services/pollenAPI");
const router = express.Router();

router.use(cors());
router.use(express.json());

router.get("/pollen", async (req, res) => {
  const currentLocation = getLocationFromIP()
  const currentTime = getCurrentTime();
  const data = await getPollen(currentLocation[0], currentLocation[1], currentTime);

  res.json(data);
});

export default router;