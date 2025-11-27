import User from "../../models/usuarioModel";
import { JwtHelper } from "../../utils/jwt";
import { BcryptHelper } from "../../utils/bcrypt";

export class AuthService {
  private jwtH = new JwtHelper();
  private bcrypt = new BcryptHelper();
  private userModel = User;

  async register(
    nombre: string,
    email: string,
    password: string,
    rol: "admin" | "user"
  ) {
    const existing = await this.userModel.findOne({ email });
    if (existing) throw new Error("El email ya está registrado");

    const hashedPassword = await this.bcrypt.hashPassword(password);
    await this.userModel.create({
      nombre,
      email,
      password: hashedPassword,
      rol,
    });

    return {
      message: "Usuario registrado exitosamente.",
    };
  }

  async login(email: string, password: string) {
    const user = await this.userModel.findOne({ email });
    if (!user) throw new Error("El email que ingresaste no está registrado");

    const isValid = await this.bcrypt.comparePassword(password, user.password);
    if (!isValid) throw new Error("La contraseña es incorrecta");

    const pyload = {
      id: user._id.toString(),
      email: user.email,
      rol: user.rol,
    };

    const token = this.jwtH.crearToken(pyload);

    return {
      token,
      message: "Inicio de sesión exitoso.",
    };
  }

  async getUsers() {
    const users = await this.userModel.find();
    return users;
  }
}
