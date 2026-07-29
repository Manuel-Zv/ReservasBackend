import { ReservaModel } from "../models/reservaModel.js";

export const getReservas = async (req, res) => {
  try {
    const reservas = await ReservaModel.findAll();
    res.status(200).json(reservas);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const getReservasPorEstado = async (req, res) => {
  try {
    const { estado } = req.params;
    const reservas = await ReservaModel.findAll({
      where: { estado },
    });
    res.status(200).json(reservas);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const crearReserva = async (req, res) => {
  try {
    const nuevaReserva = await ReservaModel.create(req.body);
    res.status(201).json(nuevaReserva);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

export const actualizarReserva = async (req, res) => {
  try {
    const { id } = req.params;
    const [filasAfectadas] = await ReservaModel.update(req.body, {
      where: { id },
    });

    if (filasAfectadas === 0) {
      return res.status(404).json({ error: "Reserva no encontrada" });
    }

    const reservaActualizada = await ReservaModel.findByPk(id);
    res.status(200).json(reservaActualizada);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

export const eliminarReserva = async (req, res) => {
  try {
    const { id } = req.params;
    const eliminados = await ReservaModel.destroy({
      where: { id },
    });

    if (!eliminados) {
      return res.status(404).json({ error: "Reserva no encontrada" });
    }

    res.status(200).json({ mensaje: "Reserva eliminada con éxito" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};