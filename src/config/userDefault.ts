import User from "../models/usuarioModel";
import { BcryptHelper } from "../utils/bcrypt";
import { configVars } from "./env";
class CreateDefaultData {
  private static instance: CreateDefaultData;
  private userModel = User;
  private isCreating = false;
  private bcryptHelper = new BcryptHelper();
  private env = configVars;

  private constructor() {}
  public static getInstance(): CreateDefaultData {
    if (!CreateDefaultData.instance) {
      CreateDefaultData.instance = new CreateDefaultData();
    }
    return CreateDefaultData.instance;
  }

  public async initialize(): Promise<void> {
    if (this.isCreating) return;
    this.isCreating = true;

    console.log("Inicializando datos por defecto...");
    await this.createDefaultAdmin();
    console.log(" Datos por defecto cargados correctamente.");
  }

  private async createDefaultAdmin() {
    const adminEmail = this.env.ADMIN_EMAIL;
    const adminPassword = this.env.ADMIN_PASSWORD;

    try {
      const existingAdmin = await this.userModel.findOne({ email: adminEmail });

      if (!existingAdmin) {
        const hashedPassword = await this.bcryptHelper.hashPassword(
          adminPassword
        );
        const adminUser = new this.userModel({
          nombre: "Administrador",
          email: adminEmail,
          password: hashedPassword,
          rol: "admin",
        });

        await adminUser.save();
        console.log(`Admin creado: ${adminEmail}`);
      } else {
        console.log("Admin ya existente, no se crea nuevamente.");
      }
    } catch (error) {
      console.log("Error al crear el admin:", error);
    }
  }
}

export default CreateDefaultData;
