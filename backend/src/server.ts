import { app } from "./app";
import { initDb } from "./db";
import pollenRoutes from "./routes/pollenRoutes";
import { getPollen } from "./modules/pollen/pollen.controller";

// Pollen routes from the externe-api and heatmap-generator merges. They mount
// onto the `app` instance configured in ./app (CORS + session + JSON body).
app.use("/api", pollenRoutes);
app.get("/pollen", getPollen);

const PORT = Number(process.env.PORT) || 3001;

initDb()
    .then(() => {
        app.listen(PORT, () => {
            console.log(`Backend running on port ${PORT}`);
        });
    })
    .catch((err) => {
        console.error("Failed to initialize database:", err);
        process.exit(1);
    });
