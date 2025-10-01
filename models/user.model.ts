import mongoose, { Schema, Document } from "mongoose";

export interface IUser extends Document {
  nombre: string;
  email: string;
  password: string;
  rol: "admin" | "user";
}

const userSchema = new Schema<IUser>({
  nombre: { type: String, required: true },
  email: { type: String, unique: true, required: true },
  password: { type: String, required: true },
  rol: { type: String, enum: ["admin", "user"], default: "user" }
}, { timestamps: true });

export default mongoose.model<IUser>("User", userSchema);
