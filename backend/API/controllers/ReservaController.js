import ReservaService from '../services/ReservaService.js';

class ReservaController {
    static async listarReservas(req, res) {
        try {
            const reservas = await ReservaService.listarReservas();
            // Retorna o array de reservas diretamente
            res.status(200).json(reservas);
        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    }

    static async criarReserva(req, res) {
        try {
            // É uma boa prática pegar o ID do usuário do token, não do corpo
            const dadosParaCriar = {
                ...req.body,
                id_user: req.usuario.id // Supondo que o middleware adiciona 'req.usuario'
            };
            const novaReserva = await ReservaService.criarReserva(dadosParaCriar);
            // Retorna o objeto da nova reserva diretamente
            res.status(201).json(novaReserva);
        } catch (error) {
            res.status(400).json({ error: error.message });
        }
    }

    static async editarReserva(req, res) {
        try {
            const { id } = req.params; // Pega o ID da URL
            const dadosParaEditar = req.body; // Pega os novos dados do corpo
            const reservaEditada = await ReservaService.editarReserva(id, dadosParaEditar);
            res.status(200).json(reservaEditada);
        } catch (error) {
            res.status(404).json({ error: error.message });
        }
    }

    static async deletarReserva(req, res) {
        try {
            const { id } = req.params; // Pega o ID da URL
            await ReservaService.deletarReserva(id);
            // Retorna uma mensagem de sucesso, não um objeto
            res.status(200).json({ mensagem: 'Reserva deletada com sucesso.' });
        } catch (error) {
            res.status(404).json({ error: error.message });
        }
    }
}

export default ReservaController;