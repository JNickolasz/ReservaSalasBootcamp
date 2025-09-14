import ReservaModel from '../models/ReservaModel.js';

class ReservaService {
    static async listarReservas() {
        return ReservaModel.listarReservas();
    }

    static async criarReserva(dados) {
        // 1. Usa a nova função do Model para validar o horário
        const reservasConflitantes = await ReservaModel.verificarConflito(
            dados.id_sala,
            dados.horario_inicio,
            dados.horario_fim
        );

        if (reservasConflitantes.length > 0) {
            throw new Error('Esta sala já está reservada nesse horário.');
        }

        // 2. Chama o criarReserva do Model com os parâmetros CORRETOS
        return ReservaModel.criarReserva(
            dados.id_sala,
            dados.id_user,
            dados.horario_inicio,
            dados.horario_fim
        );
    }

    static async editarReserva(id_reserva, dados) {
        // 3. Chama o editarReserva do Model com os parâmetros CORRETOS
        return ReservaModel.editarReserva(
            id_reserva,
            dados.horario_inicio,
            dados.horario_fim
        );
    }

    static async deletarReserva(id) {
        return ReservaModel.deletarReserva(id);
    }
}

export default ReservaService;