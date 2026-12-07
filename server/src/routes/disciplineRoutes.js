
import { Router } from "express";

import {
    getAll,
    getOne,
    create,
    update,
    remove,
} from "../controllers/disciplineController.js";

import { authenticateToken } from "../middleware/authMiddleware.js";

const router = Router();

// ѕубличное чтение
router.get("/", getAll);
router.get("/:id", getOne);

// »зменение данных Ч только после авторизации
router.post("/", authenticateToken, create);
router.put("/:id", authenticateToken, update);
router.patch("/:id", authenticateToken, update);
router.delete("/:id", authenticateToken, remove);

export default router;
