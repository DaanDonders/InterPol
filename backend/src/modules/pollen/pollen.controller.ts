import { Request, Response } from "express";
import { PollenService } from "./pollen.service";
import { ExternalPollenAdapter } from "./externalPollen.adapter";
import { NLSparseGrid } from "./grid/nl.sparse";

const service = new PollenService(new ExternalPollenAdapter());

// Single grid instance, adjustable for development/testing purposes. May be extended to support multiple grids or dynamic grid generation in the future.
const grid = new NLSparseGrid();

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

        const result = await service.getPollenBatch(type, grid);

        res.json(result);
    } catch (err) {
        res.status(400).json({
            error: err instanceof Error ? err.message : "Unknown error",
        });
    }
};