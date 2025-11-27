import * as express from "express";
import * as morgan from "morgan";
import { connectionDB } from "./config/database";
import authRoutes from "./api/auth/auth.routes";
import equipamentRoutes from "./api/equipament/equipament.routes";
import { configVars } from "./config/env";

const app = express();

//Middlewares
app.use(morgan("dev"));
app.use(express.json());

//Conexion a la base de datos
connectionDB();

//Rutas
app.use("/api/auth", authRoutes);
//app.use("/api/equipos", equipoRoutes);
app.use("/api/equipament", equipamentRoutes);
//Iniciar el servidor
app.listen(configVars.PORT, () => {
  console.log(`🚀 Servidor en http://localhost:${configVars.PORT}`);
});
