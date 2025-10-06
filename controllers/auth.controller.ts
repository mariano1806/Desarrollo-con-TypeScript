import { Request, Response } from "express";
import { registrarUsuario, loginUsuario, registerFirstAdmin as registerFirstAdminService } from "../services/auth.service";

export const register = async (req: Request, res: Response) => {
  try {
    const { nombre, email, password } = req.body;
    const rol = req.body.rol || "user";
    const usuario = await registrarUsuario({ nombre, email, password, rol });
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

export const registerFirstAdmin = async (req: Request, res: Response) => {
  try {
    const { nombre, email, password } = req.body;
    const newAdmin = await registerFirstAdminService(nombre, email, password);
    res.status(201).json(newAdmin);
  } catch (error: any) {
    res.status(400).json({ msg: error.message });
  }
};
