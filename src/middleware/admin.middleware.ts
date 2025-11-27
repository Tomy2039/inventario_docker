import { Request, Response, NextFunction } from "express";

export class AdminMiddleware {
  static isAdmin(req: Request, res: Response, next: NextFunction) {
    if (req.user?.rol !== "admin") {
      return res
        .status(403)
        .json({ error: "Acceso denegado. Se requiere rol de administrador." });
    }
    next();
  }
}

export const adminMiddleware = AdminMiddleware.isAdmin;
