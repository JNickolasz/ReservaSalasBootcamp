import UsuarioService from '../services/UsuarioService.js';

class UsuarioController {
    static async criarUsuario(req, res) {

        // --- ADICIONE ESTE BLOCO DE DEBUG ---
        console.log('--- NOVA REQUISIÇÃO PARA CRIAR USUÁRIO ---');
        console.log('CABEÇALHOS (HEADERS):', req.headers);
        console.log('CORPO (BODY) RECEBIDO:', req.body);
        console.log('-----------------------------------------');
        // ------------------------------------

        try {
            const usuario = await UsuarioService.criarUsuario(req.body);
            res.status(201).json(usuario);
        } catch (error) {
            res.status(400).json({ error: error.message });
        }
    }
    static async listarUsuarios(req, res) {
        try {
            const usuarios = await UsuarioService.listarUsuarios();
            res.status(200).json(usuarios);
        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    }
    static async buscarUsuarioPorId(req, res) {
        try {
            const usuario = await UsuarioService.buscarUsuarioPorId(req.params.id);
            res.status(200).json(usuario);
        } catch (error) {
            res.status(404).json({ error: error.message });
        }
    }
    static async deletarUsuario(req, res) {
        try {
            const usuario = await UsuarioService.deletarUsuario(req.params.id);
            res.status(200).json(usuario);
        } catch (error) {
            res.status(404).json({ error: error.message });
        }
    }
        static async buscarUsuarioPorEmail(req, res) {
        try {
            const usuario = await UsuarioService.buscarUsuarioPorEmail(req.params.id);
            res.status(200).json(usuario);
        } catch (error) {
            res.status(404).json({ error: error.message });
        }
    }
}

export default UsuarioController;