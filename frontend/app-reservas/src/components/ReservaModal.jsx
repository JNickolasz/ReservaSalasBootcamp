import React, { useState } from 'react';
import api from '../api/api';
import useAuth from '../hooks/useAuth.js';

const ReservaModal = ({ sala, horario, data, onClose, onReservaConfirmada }) => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const { user } = useAuth();

  if (!sala) return null;

  const horarioFim = new Date(horario);
  horarioFim.setHours(horarioFim.getHours() + 1);

  const handleConfirmarReserva = async () => {
    setLoading(true);
    setError('');
    
    const reservaData = {
      id_sala: sala.id_sala,
      id_user: user.id_user,
      horario_inicio: horario.toISOString(),
      horario_fim: horarioFim.toISOString(),
    };

    try {
      await api.post('/reservas', reservaData);
      onReservaConfirmada();
      onClose();
    } catch (err) {
      setError(err.response?.data?.error || 'Não foi possível fazer a reserva. O horário pode ter sido ocupado.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="modal-overlay">
      <div className="modal-content">
        <h2>Confirmar Reserva</h2>
        <p><strong>Sala:</strong> {sala.tipo_sala}</p>
        <p><strong>Capacidade:</strong> {sala.capacidade} pessoas</p>
        <p><strong>Data:</strong> {data.toLocaleDateString('pt-BR')}</p>
        <p><strong>Horário:</strong> {horario.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })} - {horarioFim.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })}</p>
        
        {error && <p className="error-message">{error}</p>}

        <div className="modal-actions">
          <button onClick={onClose} className="btn btn-secondary" disabled={loading}>Cancelar</button>
          <button onClick={handleConfirmarReserva} className="btn" disabled={loading}>
            {loading ? 'Reservando...' : 'Confirmar'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default ReservaModal;