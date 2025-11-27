export interface IUser {
  nombre: string;
  email: string;
  password: string;
  rol: "admin" | "user";
}
