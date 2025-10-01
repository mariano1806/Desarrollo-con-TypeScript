import Equipo, { IEquipo } from "../models/equipo.model";

export const crearEquipoService = async (data: Partial<IEquipo>) => {
  const equipo = new Equipo(data);
  await equipo.save();
  return equipo;
};

export const listarEquiposService = async () => {
  return Equipo.find().populate("responsable", "nombre email");
};
