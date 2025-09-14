import { Router } from 'express';
const router = Router();
import AuthController from '../controllers/AuthController.js';


/**
 * @swagger
 * /auth/login:
 *   post:
 *     summary: Realiza o login do usuário e retorna um token JWT
 *     tags: [Autenticação]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - email
 *               - senha
 *             properties:
 *               email:
 *                 type: string
 *                 description: O email do usuário para login.
 *                 example: "teste@email.com"
 *               senha:
 *                 type: string
 *                 description: A senha do usuário.
 *                 example: "senha123"
 *     responses:
 *       200:
 *         description: Login bem-sucedido, retorna o token e dados do usuário.
 *       401:
 *         description: Credenciais inválidas.
 */
router.post('/login', AuthController.login);

export default router;