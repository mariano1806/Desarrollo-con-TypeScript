import jwt from "jsonwebtoken";

export const generarToken = (payload: object): string => {
  return jwt.sign(payload, process.env.JWT_SECRET || "secreto", { expiresIn: "1h" });
};
