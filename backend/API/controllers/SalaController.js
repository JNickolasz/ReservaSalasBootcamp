import SalaService from '../services/SalaService.js';

class SalaController {
    static async listarSalas(req, res) {
        try {
            const salas = await SalaService.listarSalas();
            res.status(200).json(salas);
        } catch (error) {
            res.status(500).json({ erro: error.message });
        }
    }

    static async listarSalasDisponiveis(req, res) {
        try {
            const salas = await SalaService.listarSalasDisponiveis();
            res.status(200).json(salas);
        } catch (error) {
            res.status(500).json({ erro: error.message });
        }
    }

    static async listarSalasReservadas(req, res) {
        try {
            const salas = await SalaService.listarSalasReservadas();
            res.status(200).json(salas);
        } catch (error) {
            res.status(500).json({ erro: error.message });
        }
    }

    static async buscarSala(req, res) {
        try {
            const sala = await SalaService.buscarSalaPorId(req.params.id);
            res.status(200).json(sala);
        } catch (error) {
            if (error.message.includes('não encontrada')) {
                res.status(404).json({ erro: error.message });
            } else {
                res.status(500).json({ erro: error.message });
            }
        }
    }

    static async criarNovaSala(req, res) {
        try {
            const novaSala = await SalaService.criarNovaSala(req.body);
            res.status(201).json(novaSala);
        } catch (error) {
            if (error.message.includes('obrigatórios')) {
                res.status(400).json({ erro: error.message });
            } else {
                res.status(500).json({ erro: error.message });
            }
        }
    }

    static async deletarSala(req, res) {
        try {
            const resultado = await SalaService.deletarSala(req.params.id);
            res.status(200).json(resultado);
        } catch (error) {
            if (error.message.includes('não encontrada')) {
                res.status(404).json({ erro: error.message });
            } else {
                res.status(500).json({ erro: error.message });
            }
        }
    }
}

export default SalaController;