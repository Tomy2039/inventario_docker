import * as jwt from "jsonwebtoken";
import { IPayload } from "../core/types/jwt.entity";
import { configVars } from "../config/env";

export class JwtHelper {
  crearToken(pyload: IPayload): string {
    return jwt.sign(pyload, configVars.JWT_SECRET, { expiresIn: "1d" });
  }

  verificarToken(token: string) {
    try {
      return jwt.verify(token, configVars.JWT_SECRET) as IPayload;
    } catch (error) {
      throw new Error("Token inválido o expirado.");
    }
  }

  decodificarToken(token: string) {
    try {
      return jwt.decode(token) as IPayload;
    } catch (error) {
      console.log("Error JWT:", error);
    }
  }
}
