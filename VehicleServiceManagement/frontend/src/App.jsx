import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import Login from './component/login';
import AdminComponent from './component/admin-portal-components/adminComponent';
import ServiceAdviserComponent from './component/service-adviser-components/serviceAdvicerComponent';
import { getUser } from './component/service-adviser-components/services/authService';

function AdminProtectedRoute({ children }) {
  const user = getUser();
  return user && user.role === 'ADMIN' ? children : <Navigate to="/vehicle-service-management/login" />;
}

function AdviserProtectedRoute({ children }) {
  const location = useLocation();
  const state = location.state;

  return state && state.role === 'ADVISOR' && state.adviserId
    ? React.cloneElement(children, { adviserId: state.adviserId, username: state.username })
    : <Navigate to="/vehicle-service-management/login" />;
}

function App() {
  return (
    <Router>
      <Routes>
        {/* Redirect root to login */}
        <Route path="/" element={<Navigate to="/vehicle-service-management/login" />} />

        {/* Login route */}
        <Route path="/vehicle-service-management/login" element={<Login />} />

        {/* Admin protected route */}
        <Route
          path="/vehicle-service-management/admin-portal"
          element={
            <AdminProtectedRoute>
              <AdminComponent />
            </AdminProtectedRoute>
          }
        />

        {/* Adviser protected route with dynamic adviserId from navigation */}
        <Route
          path="/vehicle-service-management/service-adviser-portal"
          element={
            <AdviserProtectedRoute>
              <ServiceAdviserComponent />
            </AdviserProtectedRoute>
          }
        />
      </Routes>
    </Router>
  );
}

export default App;
