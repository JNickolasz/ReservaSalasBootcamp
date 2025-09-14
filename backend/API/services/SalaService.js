import SalaModel from '../models/SalaModel.js';

class SalaService {
    static async listarSalas() {
        try {
            const result = await SalaModel.listarSalas();
            return result.rows;
        } catch (error) {
            throw new Error('Falha ao listar salas: ' + error.message);
        }
    }

    static async listarSalasDisponiveis() {
        try {
            const result = await SalaModel.listarSalasDisponiveis();
            return result.rows;
        } catch (error) {
            throw new Error('Falha ao listar salas disponíveis: ' + error.message);
        }
    }

    static async listarSalasReservadas() {
        try {
            const result = await SalaModel.listarSalasReservadas();
            return result.rows;
        } catch (error) {
            throw new Error('Falha ao listar salas reservadas: ' + error.message);
        }
    }

    static async buscarSala(id) {
        try {
            const result = await SalaModel.buscarSala(id);
            if (result.rows.length === 0) {
                throw new Error('Sala não encontrada');
            }
            return result.rows[0];
        } catch (error) {
            throw new Error('Falha ao buscar sala: ' + error.message);
        }
    }

    static async criarNovaSala(dadosSala) {
        try {
            const { tipo_sala, capacidade, status = 'disponível' } = dadosSala;
            
            if (!tipo_sala || !capacidade) {
                throw new Error('Tipo e capacidade são obrigatórios');
            }

            const result = await SalaModel.criarSala(tipo_sala, capacidade, status);
            return result.rows[0];
        } catch (error) {
            throw new Error('Falha ao criar sala: ' + error.message);
        }
    }

    static async deletarSala(id) {
        try {
            const result = await SalaModel.deletarSala(id);
            if (result.rowCount === 0) {
                throw new Error('Sala não encontrada para deleção');
            }
            return { mensagem: 'Sala deletada com sucesso' };
        } catch (error) {
            throw new Error('Falha ao deletar sala: ' + error.message);
        }
    }
}

export default SalaService;