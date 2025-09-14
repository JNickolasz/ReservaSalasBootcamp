import jwt from 'jsonwebtoken';
import bcrypt from 'bcrypt';
import UsuarioService from './UsuarioService.js';
import dotenv from 'dotenv';
dotenv.config();

class AuthService {
    static async login(email, senha) {
        // 1. Busca o usuário pelo email
        const usuario = await UsuarioService.buscarUsuarioPorEmail(email);
        if (!usuario) throw new Error('Credenciais inválidas');

        // 2. Verifica a senha
        const senhaValida = await bcrypt.compare(senha, usuario.senha);
        if (!senhaValida) throw new Error('Credenciais inválidas');

        // 3. Gera o token JWT
        const token = jwt.sign(
            { id: usuario.id, email: usuario.email },
            process.env.JWT_SECRET,
            { expiresIn: '1h' }
        );

        return { token, usuario };
    }

    static async verificarToken(token) {
        return jwt.verify(token, process.env.JWT_SECRET);
    }
}

export default AuthService;