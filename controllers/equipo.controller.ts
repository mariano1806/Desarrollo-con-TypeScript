import { Request, Response } from "express";
import { crearEquipoService, listarEquiposService } from "../services/equipo.service";

export const crearEquipo = async (req: Request, res: Response) => {
  try {
    const equipo = await crearEquipoService(req.body);
    res.status(201).json(equipo);
  } catch (error: any) {
    res.status(400).json({ msg: error.message });
  }
};

export const obtenerEquipos = async (req: Request, res: Response) => {
  try {
    const equipos = await listarEquiposService();
    res.json(equipos);
  } catch (error: any) {
    res.status(500).json({ msg: error.message });
  }
};
