import { Schema } from "mongoose";
export interface IEquipo {
  nombre: string;
  tipo: "laptop" | "desktop";
  estado: "activo" | "inactivo" | "en_reparacion";
  responsable: Schema.Types.ObjectId;
}
