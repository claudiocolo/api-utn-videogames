import { Router } from "express";
import { getAuth, login, register } from "../controllers/auth.controller.js";

const authRouter = Router();

authRouter.get("/", getAuth);
authRouter.post("/register", register);
authRouter.post("/login", login);

export { authRouter };