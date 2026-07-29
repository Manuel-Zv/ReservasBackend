import { DataTypes } from "sequelize";
import { sequelize } from "../db/conexion.js";

export const ReservaModel = sequelize.define(
  "reservas",
  {
    id: {
      autoIncrement: true,
      primaryKey: true,
      type: DataTypes.INTEGER,
    },
    responsable: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    correo: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    aula: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    fechaReserva: {
      type: DataTypes.DATEONLY,
      allowNull: false,
    },
    horaInicio: {
      type: DataTypes.TIME,
      allowNull: false,
    },
    horaFin: {
      type: DataTypes.TIME,
      allowNull: false,
    },
    motivo: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
    participantes: {
      type: DataTypes.INTEGER,
      defaultValue: 1,
    },
    estado: {
      type: DataTypes.ENUM("pendiente", "aprobada", "cancelada"),
      defaultValue: "pendiente",
    },
    createdAt: {
      type: DataTypes.DATE,
      defaultValue: DataTypes.NOW,
    },
  },
  {
    timestamps: false,
  }
);