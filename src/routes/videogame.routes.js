import express from "express"
import { verifyToken } from "../middleware/auth.middleware.js";
import { deleteVideogame, getVideogames, postVideogame, putVideogame } from "../controllers/videogame.controller.js";

const videogameRouter = express.Router()

videogameRouter.use(verifyToken)

videogameRouter.get("/", getVideogames);

videogameRouter.post("/", postVideogame)

videogameRouter.put("/:id", putVideogame)

videogameRouter.delete("/:id", deleteVideogame)

export { videogameRouter }