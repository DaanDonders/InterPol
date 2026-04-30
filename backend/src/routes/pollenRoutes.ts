import express from "express";
import { getPollen, getPollenHeatmap } from "../modules/pollen/pollen.controller";

const router = express.Router();

router.get("/pollen", getPollen);
router.get("/pollen/heatmap", getPollenHeatmap);

export default router;