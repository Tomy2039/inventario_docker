import * as bcrypt from "bcryptjs";
import { configVars } from "../config/env";
export class BcryptHelper {
  public async hashPassword(password: string): Promise<string> {
    return bcrypt.hash(password, configVars.GEN_SALT as number);
  }

  public async comparePassword(
    password: string,
    hashedPassword: string
  ): Promise<boolean> {
    return bcrypt.compare(password, hashedPassword);
  }
}
