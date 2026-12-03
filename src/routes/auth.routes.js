import express from "express";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken"
import { User } from "../models/User.js";

const authRouter = express.Router();

authRouter.get("/", (req, res) => {
    res.json({
        message: "Ruta de autenticación funcionando"
    });
});

authRouter.post("/register", async (req, res) => {
    try {
        const { username, email, password } = req.body;

        if (!username || !email || !password) {
    return res.status(400).json({
        message: "Todos los campos son obligatorios"
    });
}

if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return res.status(400).json({
        message: "El email no tiene un formato válido"
    });
}

if (password.length < 6) {
    return res.status(400).json({
        message: "La contraseña debe tener al menos 6 caracteres"
    });
}
        const existingUser = await User.findOne({ email });

        if (existingUser) {
            return res.status(409).json({
                message: "El email ya está registrado"
            });
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const user = new User({
            username,
            email,
            password: hashedPassword
        });

        await user.save();

        res.status(201).json({
            message: "Usuario registrado correctamente",
            user: {
                id: user._id,
                username: user.username,
                email: user.email
            }
        });

    } catch (error) {
        res.status(500).json({
            message: "Error interno del servidor"
});
    }
});

authRouter.post("/login", async (req, res) => {
    try {
        const { email, password } = req.body;

        const user = await User.findOne({ email });

        if (!user) {
            return res.status(401).json({
                message: "Email o contraseña incorrectos"
            });
        }

        const passwordMatch = await bcrypt.compare(password, user.password);

        if (!passwordMatch) {
            return res.status(401).json({
                message: "Email o contraseña incorrectos"
            });
        }

const token = jwt.sign(
    { id: user._id },
    process.env.JWT_SECRET,
    { expiresIn: "1h" }
);

res.json({
    message: "Inicio de sesión exitoso",
    token,
    user: {
        id: user._id,
        username: user.username,
        email: user.email
    }
});

    } catch (error) {
        res.status(500).json({
            message: "Error interno del servidor"
});
    }
});

export { authRouter };