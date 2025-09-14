import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import useAuth from '../hooks/useAuth.js';

const AuthPage = ({ isLogin = false }) => {
    const [formData, setFormData] = useState({ nome: '', email: '', senha: '', telefone: '' });
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');
    const { login, register } = useAuth();
    const navigate = useNavigate();

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setSuccess('');
        try {
            if (isLogin) {
                await login(formData.email, formData.senha);
                navigate('/home');
            } else {
                await register(formData);
                setSuccess('Cadastro realizado! Redirecionando para o login...');
                setTimeout(() => navigate('/login'), 2000);
            }
        } catch (err) {
            setError(err.response?.data?.erro || err.response?.data?.error || 'Ocorreu um erro.');
        }
    };

    return (
        <div className="auth-container">
            <div className="auth-box">
                <h2>{isLogin ? 'Login' : 'Crie sua Conta'}</h2>
                <form onSubmit={handleSubmit}>
                    {error && <p className="error-message">{error}</p>}
                    {success && <p className="success-message">{success}</p>}
                    
                    {!isLogin && (
                        <div className="form-group">
                            <label htmlFor="nome">Nome Completo</label>
                            <input type="text" name="nome" onChange={handleChange} required />
                        </div>
                    )}

                    <div className="form-group">
                        <label htmlFor="email">Email</label>
                        <input type="email" name="email" onChange={handleChange} required />
                    </div>
                    <div className="form-group">
                        <label htmlFor="senha">Senha</label>
                        <input type="password" name="senha" onChange={handleChange} required />
                    </div>

                    {!isLogin && (
                        <div className="form-group">
                            <label htmlFor="telefone">Telefone</label>
                            <input type="tel" name="telefone" placeholder="11987654321" onChange={handleChange} required />
                        </div>
                    )}
                    
                    <button type="submit" className="btn btn-block">{isLogin ? 'Entrar' : 'Registrar'}</button>
                </form>
                <p className="form-switch">
                    {isLogin ? "Ainda não tem uma conta? " : "Já tem uma conta? "}
                    <Link to={isLogin ? "/register" : "/login"}>
                        {isLogin ? "Crie agora" : "Faça login"}
                    </Link>
                </p>
            </div>
        </div>
    );
};

export default AuthPage;