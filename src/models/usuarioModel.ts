import { Schema, model } from "mongoose";
import { IUser } from "../core/domain/users.entity";

const userSchema = new Schema<IUser>(
  {
    nombre: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    rol: { type: String, enum: ["admin", "user"], default: "user" },
  },
  { timestamps: true }
);

const User = model<IUser>("User", userSchema);
export default User;
