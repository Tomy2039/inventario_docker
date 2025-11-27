export interface IPayload {
  id: string;
  email: string;
  rol: "admin" | "user";
}

declare global {
  namespace Express {
    interface Request {
      user?: IPayload;
    }
  }
}
