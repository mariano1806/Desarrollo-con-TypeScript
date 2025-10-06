import express from "express";
import dotenv from "dotenv";
import mongoConnection from "../config/db";
import authRoutes from "../routes/auth.routes";
import equipoRoutes from "../routes/equipo.routes";

dotenv.config();

const app = express();
app.use(express.json());

const startServer = async () => {
  await mongoConnection.connect();

  app.use("/api/auth", authRoutes);
  app.use("/api/equipos", equipoRoutes);

  const PORT = process.env.PORT || 4000;
  app.listen(PORT, () => console.log(`Servidor corriendo en puerto ${PORT}`));
};

startServer();
