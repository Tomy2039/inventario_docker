import { Request, Response, NextFunction } from "express";
import { JwtHelper } from "../utils/jwt";

export class AuthMiddleware {
  private static jwtHelper = new JwtHelper();

  static authenticate(req: Request, res: Response, next: NextFunction): void {
    const authHeader = req.header("Authorization");

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      res.status(401).json({
        success: false,
        error: "Token no proporcionado o formato inválido.",
      });
      return;
    }

    const token = authHeader.substring(7);

    try {
      const decoded = this.jwtHelper.verificarToken(token);
      req.user = decoded;
      next();
    } catch (err: any) {
      console.error("Error JWT:", err.message);

      res.status(401).json({
        success: false,
        error: err.message || "Token inválido o expirado.",
      });
    }
  }
}

export const authMiddleware = AuthMiddleware.authenticate;
