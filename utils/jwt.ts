import jwt from "jsonwebtoken";

export const generarToken = (payload: object): string => {
  return jwt.sign(payload, process.env.JWT_SECRET || "contraseña123", { expiresIn: "1h" });
};
