// -----
import dotenv from 'dotenv';
dotenv.config();
// -----
import express from 'express';
const app = express();
app.use(express.json());
// -----
import cors from 'cors';
import { fileURLToPath } from 'url';
import path from 'path';
// -----
const PORT = process.env.PORT || 3000;
// -----
app.use(cors());

// -----
import usuarioRoutes from './routes/UsuarioRoutes.js';
import salaRoutes from './routes/SalaRoutes.js';
import reservaRoutes from './routes/ReservaRoutes.js';
// -----
import authMiddleware from './middlewares/AuthMiddleware.js';
import authRoutes from'./routes/AuthRoutes.js';
// -----

// --DEBUG DAS ROTAS--

// console.log('Rotas carregadas:', {
//   usuario: typeof usuarioRoutes,
//   sala: typeof salaRoutes,
//   reserva: typeof reservaRoutes
// });

// -------------------

import swaggerConfig from './config/swagger.js';

app.use('/auth', authRoutes);
app.use('/salas', authMiddleware, salaRoutes);
app.use('/reservas', authMiddleware, reservaRoutes);
app.use('/usuarios', usuarioRoutes); // Tive que tirar a segurança de todas as rotas de usuário pq n tava dando certo deixar só a rota de cadastro sem o middleware.

swaggerConfig(app);

app.use((req, res) => {
  res.status(404).json({ mensagem: 'Rota não encontrada' });
});


app.listen(PORT, () => {
  console.log(`Servidor rodando na porta ${PORT}`);
  console.log('Acesse a URL: http://localhost:' + PORT);
});