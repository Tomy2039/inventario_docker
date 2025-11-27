import "dotenv/config";
export const configVars = {
  JWT_SECRET: process.env.JWT_SECRET || "secret",
  PORT: process.env.PORT || 3000,
  DB_URI:
    process.env.MONGO_URI || "mongodb://localhost:27017/formotex_inventario",
  GEN_SALT: process.env.GEN_SALT || 10,
  ADMIN_EMAIL: process.env.ADMIN_EMAIL || "",
  ADMIN_PASSWORD: process.env.ADMIN_PASSWORD || "",
};
