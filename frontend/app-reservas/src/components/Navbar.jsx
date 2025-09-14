import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import useAuth from '../hooks/useAuth.js';

const Navbar = () => {
  const { isAuthenticated, user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <header className="navbar">
      <div className="nav-brand">
        <Link to="/">SalaGo</Link>
      </div>
      <div className="nav-links">
        {isAuthenticated ? (
          <>
            <span>Bem-vindo(a), {user?.nome?.split(' ')[0]}!</span>
            <button onClick={handleLogout} className="btn btn-logout">Sair</button>
          </>
        ) : (
          <>
            <Link to="/login">Login</Link>
            <Link to="/register">Registrar</Link>
          </>
        )}
      </div>
    </header>
  );
};

export default Navbar;
