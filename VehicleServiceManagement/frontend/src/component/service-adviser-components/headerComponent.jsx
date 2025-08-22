import React from 'react';
import { useNavigate } from 'react-router-dom';
import { logoutUser } from './services/authService';

function HeaderComponent() {
  const navigate = useNavigate();

  const handleLogout = () => {
    logoutUser();
    navigate('/vehicle-service-management/login');
  };

  return (
    <header>
      <nav className="navbar navbar-dark bg-dark justify-content-between px-4">
        <a className="navbar-brand" href="#">
          Vehicle Service Management
        </a>
        <button className="btn btn-outline-light" onClick={handleLogout}>
          Logout
        </button>
      </nav>
    </header>
  );
}

export default HeaderComponent;
