import express from "express";

const authRouter = express.Router();

authRouter.get("/", (req, res) => {
    res.json({
        message: "Ruta de autenticación funcionando"
    });
});

export { authRouter };