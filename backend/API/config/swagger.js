import swaggerJsdoc from 'swagger-jsdoc';
import swaggerUi from 'swagger-ui-express'; // 1. IMPORTADO AQUI

const options = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'API de Reserva de Salas',
      version: '1.0.0',
      description: 'Documentação da API para gerenciamento de salas, usuários e reservas',
    },
    servers: [
      {
        url: 'http://localhost:3000',
        description: 'Servidor local',
      },
    ],
    components: {
      securitySchemes: {
        bearerAuth: {
          type: 'http',
          scheme: 'bearer',
          bearerFormat: 'JWT',
        },
      },
    },
    tags: [
      {
        name: 'Autenticação',
        description: 'Rotas para login e gerenciamento de token'
      }
    ]
  },
  apis: ['./routes/*.js'], 
};

const specs = swaggerJsdoc(options);

// 2. A FUNÇÃO AGORA SÓ PRECISA DO 'app'
const setupSwagger = (app) => {
    app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(specs));
};

export default setupSwagger;
