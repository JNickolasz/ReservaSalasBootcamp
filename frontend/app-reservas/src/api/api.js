import axios from 'axios';

const api = axios.create({
  // IMPORTANTE: Certifique-se de que a URL corresponde à porta do seu backend.
  baseURL: 'http://localhost:3000', 
});

// Interceptor: Adiciona o token de autenticação em CADA requisição para rotas protegidas.
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

export default api;
