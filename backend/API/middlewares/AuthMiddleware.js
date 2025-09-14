import jwt from 'jsonwebtoken';
import AuthService from '../services/AuthService.js';

const AuthMiddleware = async (req, res, next) => {
    try {
        const token = req.headers.authorization?.split(' ')[1];
        if (!token) {
            return res.status(401).json({ erro: 'Token não fornecido' });
        }

        const decoded = await AuthService.verificarToken(token);
        req.usuario = decoded;
        next();
    } catch (error) {
        // Logar o erro pode ser útil para debug
        console.error('Erro de autenticação:', error.message);
        return res.status(401).json({ erro: 'Não autorizado ou token inválido' });
    }
};

export default AuthMiddleware;