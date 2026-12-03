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

videogameSchema.index(
    { title: 1, platform: 1 },
    { unique: true }
);

const Videogame = mongoose.model("Videogame", videogameSchema)

export { Videogame }