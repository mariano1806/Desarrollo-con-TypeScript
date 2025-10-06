import User, { IUser } from "../models/user.model";
import bcrypt from "bcryptjs";
import { generarToken } from "../utils/jwt";

export const registrarUsuario = async (data: Partial<IUser>) => {
  const { nombre, email, password, rol } = data;
  const existe = await User.findOne({ email });
  if (existe) throw new Error("El email ya está registrado");

  const hashed = await bcrypt.hash(password!, 10);
  const usuario = new User({ nombre, email, password: hashed, rol });
  await usuario.save();

  return usuario;
};

export const loginUsuario = async (email: string, password: string) => {
  const usuario = await User.findOne({ email });
  if (!usuario) throw new Error("Credenciales inválidas");

  const valido = await bcrypt.compare(password, usuario.password);
  if (!valido) throw new Error("Credenciales inválidas");

  const token = generarToken({ id: usuario._id, rol: usuario.rol });
  return { usuario, token };
};

export const registerFirstAdmin = async (nombre: string, email: string, password: string) => {
  const users = await User.find();

  const hasAdmin = users.some((user) => user.rol === "admin");

  if (hasAdmin) {
    throw new Error("Ya existe un administrador registrado. Usa el endpoint normal de registro con un token de admin.");
  }

  const hashedPassword = await bcrypt.hash(password, 10);

  const newAdmin = new User({
    nombre,
    email,
    password: hashedPassword,
    rol: "admin",
  });

  await newAdmin.save();
  return newAdmin;
};
