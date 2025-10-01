import mongoose, { Schema, Document } from "mongoose";

export interface IEquipo extends Document {
  nombre: string;
  tipo: string;
  estado: "operativo" | "mantenimiento" | "baja";
  ubicacion: string;
  responsable: mongoose.Schema.Types.ObjectId;
}

const equipoSchema = new Schema<IEquipo>({
  nombre: { type: String, required: true },
  tipo: { type: String, required: true },
  estado: { type: String, enum: ["operativo", "mantenimiento", "baja"], default: "operativo" },
  ubicacion: { type: String, required: true },
  responsable: { type: Schema.Types.ObjectId, ref: "User", required: true }
}, { timestamps: true });

export default mongoose.model<IEquipo>("Equipo", equipoSchema);
