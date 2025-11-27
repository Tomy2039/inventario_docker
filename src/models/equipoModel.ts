import { Schema, model } from "mongoose";
import { IEquipo } from "../core/domain/equipament.entity";

const equipoSchema = new Schema<IEquipo>(
  {
    nombre: { type: String, required: true },
    tipo: { type: String, enum: ["laptop", "desktop"], required: true },
    estado: {
      type: String,
      enum: ["activo", "inactivo", "en_reparacion"],
      default: "activo",
    },
    responsable: { type: Schema.Types.ObjectId, ref: "User", required: true },
  },
  { timestamps: true }
);

const Equipo = model<IEquipo>("Equipo", equipoSchema);
export default Equipo;
