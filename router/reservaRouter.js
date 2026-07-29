import { Router } from "express";
import { getReservas, getReservasPorEstado, crearReserva, actualizarReserva, eliminarReserva } from "../controller/reservaController.js";

const router = Router();

router.get("/", getReservas);
router.get("/estado/:estado", getReservasPorEstado);
router.post("/", crearReserva);
router.put("/:id", actualizarReserva);
router.delete("/:id", eliminarReserva);

export default router;