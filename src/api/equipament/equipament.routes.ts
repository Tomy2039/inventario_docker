import { Router } from "express";
import { AuthController } from "./equipament.controller";
import { authMiddleware } from "../../middleware/auth.middleware";
import { adminMiddleware } from "../../middleware/admin.middleware";

export class EquipamentRoutes {
  public router: Router;
  private equipamentController: AuthController;

  constructor() {
    this.router = Router();
    this.equipamentController = new AuthController();
    this.setupRoutes();
  }

  private setupRoutes(): void {
    this.router.post(
      "/crear",
      authMiddleware,
      adminMiddleware,
      this.equipamentController.crearEquipo.bind(this.equipamentController)
    );

    this.router.delete(
      "/eliminar",
      authMiddleware,
      adminMiddleware,
      this.equipamentController.DeleteEquipo.bind(this.equipamentController)
    );

    this.router.get(
      "/mis-equipos",
      authMiddleware,
      this.equipamentController.getUsers.bind(this.equipamentController)
    );
  }

  getRouter(): Router {
    return this.router;
  }
}

export default new EquipamentRoutes().getRouter();
