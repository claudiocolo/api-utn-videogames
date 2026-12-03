import express from "express"
import { Videogame } from "../models/Videogame.js";
import { verifyToken } from "../middleware/auth.middleware.js";
import mongoose from "mongoose";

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
        if (error.code === 11000) {
            return res.status(409).json({
                message: "Este videojuego ya está registrado para esa plataforma"
            });
        }

        res.status(400).json({ message: error.message });
    }
})

videogameRouter.put("/:id", async (req, res) => {
    try {
        if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
    return res.status(400).json({
        message: "ID de videojuego inválido"
    });
}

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
    if (error.code === 11000) {
        return res.status(409).json({
            message: "Este videojuego ya está registrado para esa plataforma"
        });
    }

    res.status(400).json({ message: error.message });
}
});

videogameRouter.delete("/:id", async (req, res) => {
    try {
        if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
    return res.status(400).json({
        message: "ID de videojuego inválido"
    });
}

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