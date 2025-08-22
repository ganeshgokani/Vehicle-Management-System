import React from 'react';
import { useHistory } from 'react-router-dom';
import { getUser, logout } from '../service-adviser-components/services/authService';

function HeaderComponent() {
  const history = useHistory();
  const user = getUser();

  const handleLogout = () => {
    logout();
    history.push('/vehicle-service-management/login');
  };

  return (
    <header>
      <nav className="navbar navbar-dark bg-dark d-flex justify-content-between px-3">
        <a className="navbar-brand" href="#">
          Vehicle Service Management
        </a>

        {user && (
          <button className="btn btn-outline-light" onClick={handleLogout}>
            Logout
          </button>
        )}
      </nav>
    </header>
  );
}

export default HeaderComponent;
