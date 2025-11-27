import { body } from "express-validator";

export const AuthCreateDto = [
  body("nombre").isString().withMessage("Nombre requerido."),
  body("email").isEmail().withMessage("Email inválido."),
  body("password").isString().withMessage("Password requerido."),
  body("rol")
    .isIn(["admin", "user"])
    .withMessage("El rol debe ser 'admin' o 'user'."),
];
