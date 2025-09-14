import { Router } from 'express';
import SalaController from '../controllers/SalaController.js';
import authMiddleware from '../middlewares/AuthMiddleware.js';

const router = Router();

/**
 * @swagger
 * tags:
 *   name: Salas
 *   description: Gerenciamento de salas
 */

// Protege todas as rotas deste arquivo com autenticação
router.use(authMiddleware);

/**
 * @swagger
 * /salas:
 *   get:
 *     summary: Lista todas as salas
 *     tags: [Salas]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Uma lista de todas as salas.
 */
router.get('/', SalaController.listarSalas);

/**
 * @swagger
 * /salas/disponiveis:
 *   get:
 *     summary: Lista todas as salas disponíveis
 *     tags: [Salas]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Uma lista de salas disponíveis.
 */
router.get('/disponiveis', SalaController.listarSalasDisponiveis);

/**
 * @swagger
 * /salas/reservadas:
 *   get:
 *     summary: Lista todas as salas reservadas
 *     tags: [Salas]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Uma lista de salas reservadas.
 */
router.get('/reservadas', SalaController.listarSalasReservadas);

/**
 * @swagger
 * /salas/{id}:
 *   get:
 *     summary: Busca uma sala por ID
 *     tags: [Salas]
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
 *         description: Dados da sala encontrada.
 */
router.get('/:id', SalaController.buscarSala);

/**
 * @swagger
 * /salas:
 *   post:
 *     summary: Cria uma nova sala
 *     tags: [Salas]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               nome:
 *                 type: string
 *               capacidade:
 *                 type: integer
 *     responses:
 *       201:
 *         description: Sala criada com sucesso.
 */
router.post('/', SalaController.criarNovaSala);

/**
 * @swagger
 * /salas/{id}:
 *   delete:
 *     summary: Deleta uma sala por ID
 *     tags: [Salas]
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
 *         description: Sala deletada com sucesso.
 */
router.delete('/:id', SalaController.deletarSala);

export default router;