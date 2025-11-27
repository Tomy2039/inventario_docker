import { EquipoService } from "./equipament.service";
import { Request, Response } from "express";

export class AuthController {
  private equipamentService = new EquipoService();

  crearEquipo(req: Request, res: Response) {
    const { nombre, tipo, estado } = req.body;
    try {
      const equipo = this.equipamentService.createEquipo(nombre, tipo);
      res
        .status(201)
        .json({ message: "Equipo creado exitosamente.", Equipo: equipo });
    } catch (err: any) {
      res.status(500).json({ error: "Error al registrar usuario." });
    }
  }
  DeleteEquipo(req: Request, res: Response) {
    try {
      const { id } = req.body;
      const result = this.equipamentService.deleteEquipo(id);
      res.status(200).json(result);
    } catch (error: any) {
      res
        .status(401)
        .json({ error: error.message || "Error en la autenticación." });
    }
  }

  getUsers(req: Request, res: Response) {
    try {
      const { id_user } = req.body;
      const users = this.equipamentService.getEquiposByUserId(id_user);
      res.status(200).json(users);
    } catch (err: any) {
      res.status(500).json({ error: "Error al obtener los usuarios." });
    }
  }
}
