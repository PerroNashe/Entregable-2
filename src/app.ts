import express from "express";
import { authRutas } from "./rutas/auth.rutas";
import { plataformasRutas } from "./rutas/plataformas.rutas";
import { seriesRutas } from "./rutas/series.rutas";
import { manejarErrores } from "./middlewares/manejarErrores";

export const app = express();

app.use(express.json());

app.use("/api/auth", authRutas);
app.use("/api/plataformas", plataformasRutas);
app.use("/api/series", seriesRutas);

app.use(manejarErrores);