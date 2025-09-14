import UsuarioModel from '../models/UsuarioModel.js';
import bcrypt from 'bcrypt';
import pool from '../config/db.js';


class UsuarioService {
    static async criarUsuario(dados) {

        // --- ADICIONE ESTE BLOCO DE DEBUG ---
        console.log('--- DENTRO DO USUARIO SERVICE ---');
        console.log('Objeto "dados" recebido:', dados);
        console.log('Valor de dados.nome:', dados ? dados.nome : 'dados é undefined');
        console.log('---------------------------------');
        // ------------------------------------

        if (!dados || !dados.nome || !dados.email || !dados.senha || !dados.telefone) {
            throw new Error('Todos os campos são obrigatórios!');
        }
        if (!dados.email.includes('@')) {
            throw new Error('Email incorreto! O email deve conter um "@".');
        }
        if (dados.nome.length < 3) {
            throw new Error('O nome deve ter mais de 3 caracteres.')
        }
        if (!dados.telefone.match(/^[0-9]+$/)) {
            throw new Error('Telefone incorreto! O telefone deve conter apenas números.');
        }
        if (dados.email.length < 8) {
            throw new Error('Email incorreto! O email deve ter mais de 8 caracteres.');
        }
        if (dados.telefone.length !== 11) {
            throw new Error('Telefone incorreto! O telefone deve conter 11 dígitos.');
        }
        // Faz algumas validadções de dados 
        
        const saltRounds = 10; 
        const senhaHash = await bcrypt.hash(dados.senha, saltRounds);
        
        return await UsuarioModel.criarUsuario(dados.nome, dados.email, senhaHash, dados.telefone);
    }
    static async listarUsuarios() {
        return await UsuarioModel.listarUsuarios();
    }
    static async buscarUsuarioPorId(id) {
        return await UsuarioModel.buscarUsuario(id);
    }
    static async buscarUsuarioPorEmail(email) {
        const query = 'SELECT * FROM usuarios WHERE email = $1';
        const result = await pool.query(query, [email]);
        return result.rows[0];
    }
    static async deletarUsuario(id) {
        return await UsuarioModel.deletarUsuario(id);
    }
}

export default UsuarioService;