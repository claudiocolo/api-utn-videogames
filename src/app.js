import express from "express"
import { videogameRouter } from "./routes/videogame.routes.js"
import { authRouter } from "./routes/auth.routes.js"

const app = express()

app.use(express.json())

app.use("/api/videogames", videogameRouter)
app.use("/api/auth", authRouter)

app.get("/", (req, res) => {
    res.json({
        message: "API UTN VIDEOGAMES funcionando"
    })
})

app.use((req, res) => {
    res.status(404).json({
        message: "Ruta no encontrada"
    });
});

export { app }