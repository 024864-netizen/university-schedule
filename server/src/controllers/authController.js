
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { pool } from "../config/database.js";

export const register = async (req, res, next) => {
    try {
        const { username, password } = req.body;

        if (
            typeof username !== "string" ||
            username.trim().length < 3 ||
            typeof password !== "string" ||
            password.length < 8
        ) {
            return res.status(400).json({
                success: false,
                message: "Логін має містити від 3 символів, пароль — від 8",
            });
        }

        const passwordHash = await bcrypt.hash(password, 12);

        await pool.execute(
            "INSERT INTO users (username, password_hash) VALUES (?, ?)",
            [username.trim(), passwordHash]
        );

        res.status(201).json({
            success: true,
            message: "Користувача створено",
        });
    } catch (error) {
        if (error.code === "ER_DUP_ENTRY") {
            return res.status(409).json({
                success: false,
                message: "Такий користувач вже існує",
            });
        }
        next(error);
    }
};

export const login = async (req, res, next) => {
    try {
        const { username, password } = req.body;

        if (typeof username !== "string" || typeof password !== "string") {
            return res.status(400).json({
                success: false,
                message: "Введіть логін і пароль",
            });
        }

        const [users] = await pool.execute(
            "SELECT id, username, password_hash FROM users WHERE username = ?",
            [username.trim()]
        );

        if (
            users.length === 0 ||
            !(await bcrypt.compare(password, users[0].password_hash))
        ) {
            return res.status(401).json({
                success: false,
                message: "Невірний логін або пароль",
            });
        }

        const token = jwt.sign(
            { id: users[0].id, username: users[0].username },
            process.env.JWT_SECRET,
            { expiresIn: "1h" }
        );

        res.json({
            success: true,
            token,
            user: {
                id: users[0].id,
                username: users[0].username,
            },
        });
    } catch (error) {
        next(error);
    }
};
