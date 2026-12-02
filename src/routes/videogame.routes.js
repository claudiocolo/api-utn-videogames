import express from "express"

const videogameRouter = express.Router()

videogameRouter.get("/", (req, res) => {
    res.json({
        message: "Ruta de videojuegos funcionando"
    });
});

export { videogameRouter }