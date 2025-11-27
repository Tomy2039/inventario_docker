import mongoose from "mongoose";
import { configVars } from "./env";
import CreateDefaultData from "./userDefault";

export const connectionDB = async () => {
  try {
    await mongoose.connect(configVars.DB_URI);
    console.log("conectado a la base de datos");
    //const createDefaulUser = CreateDefaultData.getInstance();
    //await createDefaulUser.initialize();
  } catch (error) {
    console.log("se produjo un error", error);
  }
};
