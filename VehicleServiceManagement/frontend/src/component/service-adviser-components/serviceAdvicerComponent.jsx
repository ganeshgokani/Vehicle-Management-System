import React from 'react';
import { getUser } from './services/authService';
import { useNavigate } from 'react-router-dom';
import AdviserTasksComponent from './adviserTaskComponent';
import HeaderComponent from './headerComponent'; 

const ServiceAdviserComponent = () => {
  const user = getUser();  // Get adviser user info
  const navigate = useNavigate();

  // Redirect to login if not valid
  if (!user || user.role !== 'ADVISOR' || !user.adviserId) {
    navigate('/vehicle-service-management/login');
    return null;
  }

  return (
    <div>
      <HeaderComponent /> 
      <h2 className="text-center mt-4 mb-3">Welcome, {user.username}</h2>
      <AdviserTasksComponent adviserId={user.adviserId} />
    </div>
  );
};

export default ServiceAdviserComponent;
