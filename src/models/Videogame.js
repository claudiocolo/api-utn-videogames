import mongoose from "mongoose";

const videogameSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true,
    },
    genre: {
        type: String,
        required: true,
    },
    platform: {
        type: String,
        required: true
    }
}, { versionKey: false })

const Videogame = mongoose.model("Videogame", videogameSchema)

export { Videogame }