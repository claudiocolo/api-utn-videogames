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

export { videogameRouter }