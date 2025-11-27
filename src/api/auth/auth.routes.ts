import { AuthController } from "./auth.controller";
import { Router } from "express";
import { authMiddleware } from "../../middleware/auth.middleware";
import { adminMiddleware } from "../../middleware/admin.middleware";

export class AuthRoutes {
  public router: Router;
  private authController: AuthController;

  constructor() {
    this.router = Router();
    this.authController = new AuthController();
    this.setupRoutes();
  }

  private setupRoutes(): void {
    this.router.get(
      "/",
      authMiddleware,
      adminMiddleware,
      this.authController.getUsers
    );

    //privado
    this.router.post(
      "/registrar",
      authMiddleware,
      adminMiddleware,
      this.authController.register
    );

    //publico
    this.router.post("/login", this.authController.login);
  }

  getRouter(): Router {
    return this.router;
  }
}

export default new AuthRoutes().getRouter();
