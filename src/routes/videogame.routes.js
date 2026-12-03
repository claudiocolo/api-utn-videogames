import express from "express"
import { Videogame } from "../models/Videogame.js";
import { verifyToken } from "../middleware/auth.middleware.js";

const videogameRouter = express.Router()

videogameRouter.use(verifyToken)

videogameRouter.get("/", async (req, res) => {
    try {
        const videogames = await Videogame.find();
        res.json(videogames);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

videogameRouter.post("/", async (req, res) => {
    try {
        const videogame = new Videogame(req.body)
        await videogame.save()

        res.status(201).json(videogame)
    } catch (error) {
        res.status(400).json({ message: error.message })
    }
})

videogameRouter.put("/:id", async (req, res) => {
    try {
        const videogame = await Videogame.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true, runValidators: true }
        );

        if (!videogame) {
            return res.status(404).json({ message: "Videojuego no encontrado" });
        }

        res.json(videogame);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

videogameRouter.delete("/:id", async (req, res) => {
    try {
        const videogame = await Videogame.findByIdAndDelete(req.params.id);

        if (!videogame) {
            return res.status(404).json({ message: "Videojuego no encontrado" });
        }

        res.json({ message: "Videojuego eliminado correctamente" });
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

export { videogameRouter }