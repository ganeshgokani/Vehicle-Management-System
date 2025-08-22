import React from 'react';
import { getUser, logoutUser } from './service-adviser-components/services/authService';

function HeaderComponent() {
  const user = getUser();

  const handleLogout = () => {
    logoutUser();
    window.location.href = '/vehicle-service-management/login';
  };

  return (
    <header className="bg-dark text-white py-3 px-4 d-flex justify-content-between align-items-center">
      <h4 className="mb-0">Vehicle Service Management</h4>

      {user && (
        <button className="btn btn-outline-light" onClick={handleLogout}>
          Logout
        </button>
      )}
    </header>
  );
}

export default HeaderComponent;
