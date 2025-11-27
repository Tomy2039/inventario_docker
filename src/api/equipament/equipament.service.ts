// src/services/equipo.service.ts
import Equipo from "../../models/equipoModel";
import User from "../../models/usuarioModel";
import { IEquipo } from "../../core/domain/equipament.entity";
import { IUser } from "../../core/domain/users.entity";
export class EquipoService {
  private equipoModel = Equipo;
  private userModel = User;

  async getEquiposByUserId(userId: string) {
    return await this.equipoModel
      .find({ responsable: userId })
      .populate("responsable", "nombre email");
  }

  async createEquipo(
    data: Omit<IEquipo, "responsable">,
    responsableId: string
  ) {
    const user = await this.userModel.findById<IUser>(responsableId);
    if (!user) throw new Error("Responsable no encontrado");

    const equipo = new Equipo({ ...data, responsable: responsableId });
    return await equipo.save();
  }

  async deleteEquipo(id: string) {
    const equipo = await this.equipoModel.findByIdAndDelete(id);
    if (!equipo) throw new Error("Equipo no encontrado");
    return equipo;
  }
}
