import { Request, Response } from "express";
import { PollenService } from "./pollen.service";
import { ExternalPollenAdapter } from "./externalPollen.adapter";

const service = new PollenService(new ExternalPollenAdapter());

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