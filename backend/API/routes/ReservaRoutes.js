import { Router } from 'express';
import ReservaController from '../controllers/ReservaController.js';
import authMiddleware from '../middlewares/AuthMiddleware.js';

const router = Router();

/**
 * @swagger
 * tags:
 *   name: Reservas
 *   description: Gerenciamento de reservas de salas
 */

// Protege todas as rotas deste arquivo com autenticação
router.use(authMiddleware);

/**
 * @swagger
 * /reservas:
 *   get:
 *     summary: Lista todas as reservas
 *     tags: [Reservas]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Uma lista de todas as reservas.
 */
router.get('/', ReservaController.listarReservas);

/**
 * @swagger
 * /reservas:
 *   post:
 *     summary: Cria uma nova reserva
 *     tags: [Reservas]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               id_sala:
 *                 type: integer
 *               id_user:
 *                 type: integer
 *               horario_inicio:
 *                 type: string
 *                 format: date-time
 *                 example: "2025-08-07T14:00:00Z"
 *               horario_fim:
 *                 type: string
 *                 format: date-time
 *                 example: "2025-08-07T15:00:00Z"
 *     responses:
 *       201:
 *         description: Reserva criada com sucesso.
 */
router.post('/', ReservaController.criarReserva);

/**
 * @swagger
 * /reservas/{id}:
 *   put:
 *     summary: Edita uma reserva existente
 *     tags: [Reservas]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               horario_inicio:
 *                 type: string
 *                 format: date-time
 *               horario_fim:
 *                 type: string
 *                 format: date-time
 *     responses:
 *       200:
 *         description: Reserva editada com sucesso.
 */
router.put('/:id', ReservaController.editarReserva);

/**
 * @swagger
 * /reservas/{id}:
 *   delete:
 *     summary: Cancela uma reserva
 *     tags: [Reservas]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Reserva cancelada com sucesso.
 */
router.delete('/:id', ReservaController.deletarReserva);

export default router;