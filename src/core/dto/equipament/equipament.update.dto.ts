import { body } from "express-validator";

export const CreateEquipamentValidation = [
  body("id_equipo")
    .isString()
    .withMessage("El identificador del equipo es requerido."),
  body("estado")
    .isIn(["activo", "inactivo", "en_reparacion"])
    .withMessage("El estado debe ser 'activo', 'inactivo' o 'en_reparacion'."),
];
