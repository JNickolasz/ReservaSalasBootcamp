import express from 'express';
import { Router } from 'express';
const router = express.Router();
import authMiddleware from '../middlewares/AuthMiddleware.js';
import UsuarioController from '../controllers/UsuarioController.js';
/**
 * @swagger
 * /usuarios:
 *   post:
 *     summary: Cria um novo usuário
 *     tags: [Usuários]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               nome:
 *                 type: string
 *                 example: "José da Silva"
 *               email:
 *                 type: string
 *                 example: "jose.silva@example.com"
 *               senha:
 *                 type: string
 *                 example: "senhaForte123"
 *               telefone:
 *                 type: string
 *                 example: "11999998888"
 *             required:
 *               - nome
 *               - email
 *               - senha
 *               - telefone
 *     responses:
 *       201:
 *         description: Usuário criado com sucesso.
 *       400:
 *         description: Erro na requisição, dados inválidos.
 */
router.post('/', UsuarioController.criarUsuario);

// =================================================================
// ROTAS PROTEGIDAS (Precisam de Token)
// =================================================================

/**
 * @swagger
 * /usuarios:
 *   get:
 *     summary: Lista todos os usuários (Requer autenticação)
 *     tags: [Usuários]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Uma lista de todos os usuários.
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 type: object
 *                 properties:
 *                   id_user:
 *                     type: integer
 *                   nome:
 *                     type: string
 *                   email:
 *                     type: string
 */
router.get('/', authMiddleware, UsuarioController.listarUsuarios);

/**
 * @swagger
 * /usuarios/{id}:
 *   get:
 *     summary: Busca um usuário por ID (Requer autenticação)
 *     tags: [Usuários]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: O ID do usuário a ser buscado.
 *     responses:
 *       200:
 *         description: Dados do usuário encontrado.
 *       404:
 *         description: Usuário não encontrado.
 */
router.get('/:id', authMiddleware, UsuarioController.buscarUsuarioPorId);

/**
 * @swagger
 * /usuarios/{id}:
 *   delete:
 *     summary: Deleta um usuário por ID (Requer autenticação)
 *     tags: [Usuários]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: O ID do usuário a ser deletado.
 *     responses:
 *       200:
 *         description: Usuário deletado com sucesso.
 *       404:
 *         description: Usuário não encontrado.
 */
router.delete('/:id', authMiddleware, UsuarioController.deletarUsuario);

/**
 * @swagger
 * /usuarios/email/{email}:
 *   get:
 *     summary: Busca um usuário por Email (Requer autenticação)
 *     tags: [Usuários]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: email
 *         required: true
 *         schema:
 *           type: string
 *         description: O email do usuário a ser buscado.
 *     responses:
 *       200:
 *         description: Dados do usuário encontrado.
 *       404:
 *         description: Usuário não encontrado.
 */
router.get('/email/:email', authMiddleware, UsuarioController.buscarUsuarioPorEmail);

export default router;