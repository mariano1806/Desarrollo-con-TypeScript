import { Request, Response } from "express";
import { registrarUsuario, loginUsuario } from "../services/auth.service";

export const register = async (req: Request, res: Response) => {
  try {
    const usuario = await registrarUsuario(req.body);
    res.status(201).json(usuario);
  } catch (error: any) {
    res.status(400).json({ msg: error.message });
  }
};

export const login = async (req: Request, res: Response) => {
  try {
    const { email, password } = req.body;
    const { usuario, token } = await loginUsuario(email, password);
    res.json({ usuario, token });
  } catch (error: any) {
    res.status(400).json({ msg: error.message });
  }
};
