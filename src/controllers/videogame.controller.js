import { Videogame } from "../models/Videogame.js";
import mongoose from "mongoose";

const getVideogames = async (req, res) => {
    try {
        const videogames = await Videogame.find();
        res.json(videogames);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const postVideogame = async (req, res) => {
    try {
        const newVideogame = new Videogame(req.body);
        await newVideogame.save();
        res.status(201).json(newVideogame);
    } catch (error) {
        if (error.code === 11000) {
            return res.status(409).json({
                message: "Este videojuego ya está registrado para esa plataforma"
            });
        }

        res.status(400).json({ message: error.message });
    }
};

const putVideogame = async (req, res) => {
    try {
        if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
            return res.status(400).json({
                message: "ID de videojuego inválido"
            });
        }

        const updatedVideogame = await Videogame.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true, runValidators: true }
        );

        if (!updatedVideogame) {
            return res.status(404).json({
                message: "Videojuego no encontrado"
            });
        }

        res.json(updatedVideogame);
    } catch (error) {
        if (error.code === 11000) {
            return res.status(409).json({
                message: "Este videojuego ya está registrado para esa plataforma"
            });
        }

        res.status(400).json({ message: error.message });
    }
};

const deleteVideogame = async (req, res) => {
    try {
        if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
            return res.status(400).json({
                message: "ID de videojuego inválido"
            });
        }

        const deletedVideogame = await Videogame.findByIdAndDelete(req.params.id);

        if (!deletedVideogame) {
            return res.status(404).json({
                message: "Videojuego no encontrado"
            });
        }

        res.json({
            message: "Videojuego eliminado correctamente"
        });
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

export { getVideogames, postVideogame, putVideogame, deleteVideogame };