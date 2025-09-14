import pool from'../config/db.js';

class SalaModel {
    static async listarSalas() { 
        const query = 'SELECT * FROM salas';
        return pool.query(query)
    }
    static async listarSalasDisponiveis() { 
        const query = 'SELECT * FROM salas WHERE status = $1';
        return pool.query(query, ['disponível'])
    }
    static async listarSalasReservadas() {
        const query = 'SELECT * FROM salas WHERE status = $1';
        return pool.query(query, ['reservada'])
    }
    static async buscarSala(id) {
        const query = 'SELECT * FROM salas WHERE ID_sala = $1';
        return pool.query(query, [id])
    }
    static async criarNovaSala(tipo_sala, capacidade, status) {
        const query = 'INSERT INTO salas (tipo_sala, capacidade, status) VALUES ($1, $2, $3) RETURNING *';
        const values = [tipo_sala, capacidade, status];
        return pool.query(query, values)
    }
    static async deletarSala(id) {
        const query = 'DELETE FROM salas WHERE ID_sala = $1';
        return pool.query(query, [id])
    }



}

export default SalaModel;