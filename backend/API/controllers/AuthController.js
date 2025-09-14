import AuthService from '../services/AuthService.js';

class AuthController {
    static async login(req, res) {
        try {
            const { email, senha } = req.body;
            const resultado = await AuthService.login(email, senha);
            res.status(200).json(resultado);
        } catch (error) {
            res.status(401).json({ erro: error.message });
        }
    }
}

export default AuthController;