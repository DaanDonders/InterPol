import { Request, Response } from "express";
import { PollenService } from "./pollen.service";
import { ExternalPollenAdapter } from "./externalPollen.adapter";
import { NLRegionModel } from "./strategies/nl.region.model";

const service = new PollenService(new ExternalPollenAdapter());

// Single regionstrategy instance, adjustable for development/testing purposes. May be extended to support multiple countries or dynamic generation in the future.
const strategy = new NLRegionModel();

export const getPollen = async (req: Request, res: Response) => {
    try {
        const type = req.query.type as string;

        if (!type) {
            return res.status(400).json({ error: "Missing 'type' query param" });
        }

        const result = await service.getPollen(type);

        res.json(result);
    } catch (err) {
        res.status(400).json({
            error: err instanceof Error ? err.message : "Unknown error",
        });
    }
};

export const getPollenHeatmap = async (req: Request, res: Response) => {
    try {
        const type = req.query.type as string;

        if (!type) {
            return res.status(400).json({ error: "Missing 'type' query param" });
        }

        const result = await service.getPollenBatch(type, strategy);

        res.json(result);
    } catch (err) {
        res.status(400).json({
            error: err instanceof Error ? err.message : "Unknown error",
        });
    }
};