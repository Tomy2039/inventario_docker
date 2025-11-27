import { AuthService } from "./auth.service";
import { Request, Response } from "express";

export class AuthController {
  private authService = new AuthService();

  register(req: Request, res: Response) {
    const { nombre, email, password, rol } = req.body;
    try {
      const newUser = this.authService.register(nombre, email, password, rol);
      res
        .status(201)
        .json({ message: "Usuario registrado exitosamente.", user: newUser });
    } catch (err: any) {
      if (err.message === "El email ya está registrado") {
        return res.status(409).json({ error: err.message });
      }
      res.status(500).json({ error: "Error al registrar usuario." });
    }
  }
  login(req: Request, res: Response) {
    try {
      const { email, password } = req.body;
      const result = this.authService.login(email, password);
      res.status(200).json(result);
    } catch (error: any) {
      res
        .status(401)
        .json({ error: error.message || "Error en la autenticación." });
    }
  }

  getUsers(req: Request, res: Response) {
    try {
      const users = this.authService.getUsers();
      res.status(200).json(users);
    } catch (err: any) {
      res.status(500).json({ error: "Error al obtener los usuarios." });
    }
  }
}
