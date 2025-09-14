import pool from '../config/db.js';

class ReservaModel {
    static async listarReservas() {
        const query = 'SELECT * FROM reservas';
        const result = await pool.query(query);
        return result.rows;
    }

    static async criarReserva(id_sala, id_user, horario_inicio, horario_fim) {
        const query = 'INSERT INTO reservas (id_sala, id_user, horario_inicio, horario_fim) VALUES ($1, $2, $3, $4) RETURNING *';
        const values = [id_sala, id_user, horario_inicio, horario_fim];

        const result = await pool.query(query, values);
        return result.rows[0];
    }

    static async editarReserva(id_reserva, horario_inicio, horario_fim) {
        const query = 'UPDATE reservas SET horario_inicio = $1, horario_fim = $2 WHERE id_reserva = $3 RETURNING *';
        const values = [horario_inicio, horario_fim, id_reserva];
        
        const result = await pool.query(query, values);
        return result.rows[0];
    }

    static async deletarReserva(id_reserva) {
        const query = 'DELETE FROM reservas WHERE id_reserva = $1';
        const result = await pool.query(query, [id_reserva]);
        return result.rowCount;
    }

    static async verificarConflito(id_sala, horario_inicio, horario_fim) {
        const query = `
            SELECT * FROM reservas
            WHERE id_sala = $1 AND (horario_inicio, horario_fim) OVERLAPS ($2::TIMESTAMPTZ, $3::TIMESTAMPTZ)
        `;
        const values = [id_sala, horario_inicio, horario_fim];
        const result = await pool.query(query, values);
        return result.rows;
    }
}

export default ReservaModel;