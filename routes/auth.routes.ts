import { Router } from "express";
import { check } from "express-validator";
import { register, login } from "../controllers/auth.controller";
import { validarCampos } from "../middlewares/validate.middleware";
import { authMiddleware, adminMiddleware } from "../middlewares/auth.middleware";

const router = Router();

router.post("/register", [
  authMiddleware,
  adminMiddleware,
  check("nombre", "El nombre es obligatorio").not().isEmpty(),
  check("email", "El email es obligatorio").isEmail(),
  check("password", "La contraseña debe tener mínimo 6 caracteres").isLength({ min: 6 }),
  validarCampos
], register);

router.post("/login", [
  check("email", "El email es obligatorio").isEmail(),
  check("password", "La contraseña es obligatoria").not().isEmpty(),
  validarCampos
], login);

export default router;
