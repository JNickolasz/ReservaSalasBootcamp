-- -- Tabela USUARIOS
-- CREATE TABLE usuarios (
--     ID_user SERIAL PRIMARY KEY,
--     nome VARCHAR(100) NOT NULL,
--     email VARCHAR(100) UNIQUE NOT NULL,
--     telefone VARCHAR(20)
-- );

-- -- Tabela SALAS
-- CREATE TABLE salas (
--     ID_sala SERIAL PRIMARY KEY,
--     tipo_sala VARCHAR(50) NOT NULL,
--     capacidade INT NOT NULL,
--     status VARCHAR(20) DEFAULT 'disponível' CHECK (status IN ('disponível', 'ocupada', 'manutenção'))
-- );

-- -- Tabela RESERVAS
-- CREATE TABLE reservas (
--     ID_reserva SERIAL PRIMARY KEY,
--     ID_sala INT NOT NULL,
--     ID_user INT NOT NULL,
--     horario_inicio TIMESTAMP NOT NULL,
--     horario_fim TIMESTAMP NOT NULL,
--     data DATE GENERATED ALWAYS AS (horario_inicio::DATE) STORED, -- Campo derivado automaticamente
--     status VARCHAR(20) DEFAULT 'pendente' CHECK (status IN ('pendente', 'confirmada', 'cancelada')),
    
--     -- Chaves estrangeiras
--     CONSTRAINT fk_sala FOREIGN KEY (ID_sala) REFERENCES salas(ID_sala) ON DELETE CASCADE,
--     CONSTRAINT fk_usuario FOREIGN KEY (ID_user) REFERENCES usuarios(ID_user) ON DELETE CASCADE,
    
--     -- Validação de horário
--     CONSTRAINT validar_horario CHECK (horario_fim > horario_inicio)
-- );

-- -- Índices para melhorar buscas
-- CREATE INDEX idx_reservas_sala ON reservas(ID_sala);
-- CREATE INDEX idx_reservas_usuario ON reservas(ID_user);

-- Tem q lembrar de comentar após usar pra n criar dnv