import { Router } from "express";
import { check } from "express-validator";
import { crearEquipo, obtenerEquipos } from "../controllers/equipo.controller";
import { validarCampos } from "../middlewares/validate.middleware";
import { authMiddleware } from "../middlewares/auth.middleware";

const router = Router();

router.post("/", [
  authMiddleware,
  check("nombre", "El nombre es obligatorio").not().isEmpty(),
  check("tipo", "El tipo es obligatorio").not().isEmpty(),
  check("ubicacion", "La ubicación es obligatoria").not().isEmpty(),
  check("responsable", "El responsable es obligatorio").isMongoId(),
  validarCampos
], crearEquipo);

router.get("/", authMiddleware, obtenerEquipos);

export default router;
