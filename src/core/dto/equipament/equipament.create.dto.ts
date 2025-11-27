import { body } from "express-validator";

export const CreateEquipamentValidation = [
  body("nombre").isString().withMessage("Nombre requerido."),
  body("tipo")
    .isIn(["laptop", "desktop"])
    .withMessage("El tipo debe ser 'laptop' o 'desktop'."),
  body("estado")
    .isIn(["activo", "inactivo", "en_reparacion"])
    .withMessage("El estado debe ser 'activo', 'inactivo' o 'en_reparacion'."),
];
