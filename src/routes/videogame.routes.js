import express from "express"
import { Videogame } from "../models/Videogame.js";

const videogameRouter = express.Router()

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

export { videogameRouter }