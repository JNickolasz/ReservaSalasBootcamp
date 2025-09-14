import React, { useState, useEffect, useMemo } from 'react';
import api from '../api/api';
import ReservaModal from '../components/ReservaModal.jsx';

// Componente para o card de cada sala
const SalaCard = ({ sala, reservasDoDia, onHorarioSelect }) => {
  const horarios = Array.from({ length: 10 }, (_, i) => 8 + i); // 8h às 17h

  const isReservado = (hora) => {
    return reservasDoDia.some(reserva => {
      const inicio = new Date(reserva.horario_inicio).getHours();
      return hora === inicio;
    });
  };

  return (
    <div className="sala-card">
      <h3>{sala.tipo_sala}</h3>
      <p>Capacidade: {sala.capacidade} pessoas</p>
      <div className="timeline">
        {horarios.map(hora => (
          <div
            key={hora}
            className={`time-slot ${isReservado(hora) ? 'reservado' : 'disponivel'}`}
            onClick={() => !isReservado(hora) && onHorarioSelect(sala, hora)}
            title={isReservado(hora) ? 'Horário Ocupado' : `Reservar às ${hora}:00`}
          >
            {`${hora}:00`}
          </div>
        ))}
      </div>
    </div>
  );
};


const HomePage = () => {
    const [dataSelecionada, setDataSelecionada] = useState(new Date().toISOString().split('T')[0]);
    const [salas, setSalas] = useState([]);
    const [reservas, setReservas] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    // State para o Modal
    const [modalOpen, setModalOpen] = useState(false);
    const [salaParaReservar, setSalaParaReservar] = useState(null);
    const [horarioParaReservar, setHorarioParaReservar] = useState(null);

    const fetchData = async () => {
        setLoading(true);
        setError('');
        try {
            const [salasRes, reservasRes] = await Promise.all([
                api.get('/salas'),
                api.get('/reservas')
            ]);
            setSalas(salasRes.data);
            setReservas(reservasRes.data);
        } catch (err) {
            setError('Falha ao carregar dados. Tente recarregar a página.');
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchData();
    }, []);

    const reservasFiltradas = useMemo(() => {
        const selecionada = new Date(dataSelecionada);
        // Ajuste para UTC para evitar problemas de fuso horário
        selecionada.setMinutes(selecionada.getMinutes() + selecionada.getTimezoneOffset());

        return reservas.filter(reserva => {
            const inicio = new Date(reserva.horario_inicio);
            return (
                inicio.getFullYear() === selecionada.getFullYear() &&
                inicio.getMonth() === selecionada.getMonth() &&
                inicio.getDate() === selecionada.getDate()
            );
        });
    }, [dataSelecionada, reservas]);

    const handleHorarioSelect = (sala, hora) => {
        const dataHora = new Date(dataSelecionada);
        dataHora.setMinutes(dataHora.getMinutes() + dataHora.getTimezoneOffset());
        dataHora.setHours(hora, 0, 0, 0);

        setSalaParaReservar(sala);
        setHorarioParaReservar(dataHora);
        setModalOpen(true);
    };

    const handleModalClose = () => {
        setModalOpen(false);
        setSalaParaReservar(null);
        setHorarioParaReservar(null);
    };

    const handleReservaConfirmada = () => {
      // Atualiza a lista de reservas para refletir a nova reserva sem recarregar a página
      fetchData();
    };

    return (
        <div className="home-container">
            <h1>Agende sua Sala</h1>
            <p>Selecione uma data para ver os horários disponíveis.</p>

            <div className="date-picker-container">
                <label htmlFor="date-picker">Data da Reserva:</label>
                <input
                    type="date"
                    id="date-picker"
                    value={dataSelecionada}
                    onChange={(e) => setDataSelecionada(e.target.value)}
                    min={new Date().toISOString().split('T')[0]}
                />
            </div>

            {loading && <p>Carregando salas e horários...</p>}
            {error && <p className="error-message">{error}</p>}

            {!loading && !error && (
                <div className="salas-grid">
                    {salas.map(sala => (
                        <SalaCard
                            key={sala.id_sala}
                            sala={sala}
                            reservasDoDia={reservasFiltradas.filter(r => r.id_sala === sala.id_sala)}
                            onHorarioSelect={handleHorarioSelect}
                        />
                    ))}
                </div>
            )}
            
            {modalOpen && (
                <ReservaModal
                    sala={salaParaReservar}
                    horario={horarioParaReservar}
                    data={new Date(dataSelecionada)}
                    onClose={handleModalClose}
                    onReservaConfirmada={handleReservaConfirmada}
                />
            )}
        </div>
    );
};

export default HomePage;