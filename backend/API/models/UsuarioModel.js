import pool from '../config/db.js';

class UsuarioModel {

    static async criarUsuario(nome, email, senhaHash, telefone) {
        // const senhaHash = await bcrypt.hash(dados.senha, saltRounds);
        
        const query = 'INSERT INTO usuarios (nome, email, senha, telefone) VALUES ($1, $2, $3, $4) RETURNING *';
        const values = [nome, email, senhaHash, telefone];
        return await pool.query(query, values); 

    }
    static async listarUsuarios() {
        const query = 'SELECT * FROM usuarios';
        return await pool.query(query);
    }
    static async buscarUsuario(id) {
        const query = 'SELECT * FROM usuarios WHERE ID_user = $1';
        return await pool.query(query, [id]);
    }
    static async deletarUsuario(id) {
        const query = 'DELETE FROM usuarios WHERE ID_user = $1';
        const result = await pool.query(query, [id])
        return result.rowCount;
    }
    
}

export default UsuarioModel;