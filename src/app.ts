import express from "express";
import authRoutes from "./rutas/auth.rutas";
import plataformaRoutes from "./rutas/plataformas.rutas";
import serieRoutes from "./rutas/series.rutas";

const app = express();

app.use(express.json());

app.get("/health", (_req, res) => {
  res.json({ ok: true });
});

app.use("/api/auth", authRoutes);
app.use("/api/plataformas", plataformaRoutes);
app.use("/api/series", serieRoutes);

export { app };
export default app;