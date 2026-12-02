import mongoose from "mongoose";

const connectDB = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI)
        console.log("MongoDB conectado con exito")
    } catch (error) {
        console.log("Error al conectar con MongoDB", error.message)
        process.exit(1)
    }
}

export { connectDB }