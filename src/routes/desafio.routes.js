// src/routes/market.routes.js
import { Router } from "express";
import {
  getUsuarios,
  getUsuario,
  postUsuarios,
  putUsuarios,
  deleteUsuarios,
  getRecursos,
  postRecursos,
  putRecursos,
  deleteRecursos,
  getRecursosId,
  loginUsuario,
} from "../controllers/desafio.controllers.js";

const router = Router();

// Rutas para recursos
router.get(
  "/recursos",
  (req, res, next) => {
    console.log("Endpoint /recursos alcanzado");
    next();
  },
  getRecursos
);

router.get(
  "/recursos/:id",
  (req, res, next) => {
    console.log("Endpoint /recursos/:id alcanzado");
    next();
  },
  getRecursosId
);

// Rutas de CRUD para usuarios
router.get("/usuarios", getUsuarios);
// router.post("/usuarios/login", getUsuario);
router.post("/usuarios/login", loginUsuario);
router.post("/newusuarios", postUsuarios);
router.put("/usuarios/:id", putUsuarios);
router.delete("/usuarios/:id", deleteUsuarios);

// Rutas de CRUD para productos
router.post("/recursos", postRecursos);
router.put("/recursos/:id", putRecursos);
router.delete("/recursos/:id", deleteRecursos);

export default router;
