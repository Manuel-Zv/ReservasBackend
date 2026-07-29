
import express from 'express';
import cors from "cors";
import { PORT } from './config/config.js';
import { sequelize } from "./db/conexion.js";

import reservaRouter from './router/reservaRouter.js';

const _PORT = PORT || 3000;
const app = express();
app.use(express.json());
app.use(cors());

app.use('/api/reservas', reservaRouter);


async function main() {
  try {
    await sequelize.sync({ alter: true }); // Crea o actualiza la tabla 'reservas'
    console.log('Base de datos conectada con éxito.');
    
    app.listen(PORT, () => {
      console.log(`Servidor ejecutándose en http://localhost:${PORT}`);
    });
  } catch (error) {
    console.error('Error al conectar con la base de datos:', error);
  }
}

main();

