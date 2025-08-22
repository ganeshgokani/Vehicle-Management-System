import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { setUser } from './service-adviser-components/services/authService'; // Assuming you have this service to store user info
import HeaderComponent from './headerComponent';

function LoginComponent() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const history = useNavigate();

const handleLogin = async (e) => {
  e.preventDefault();
try {
  // Sending username and password to the backend for authentication
  const response = await axios.post('http://localhost:8080/api/users/login', { username, password });

  if (response.data === -1) {
    setError('Invalid username or password.');
  } else if (response.data.role === 'ADMIN') {
    setUser({ username: response.data.username, role: 'ADMIN' });

    // Redirect to admin portal
    history('/vehicle-service-management/admin-portal');
  } else if (response.data.role === 'ADVISOR') {
    const { username, adviserId } = response.data;

    // Store advisor details
    setUser({ username, role: 'ADVISOR', adviserId });

    // Redirect to service adviser portal
    history('/vehicle-service-management/service-adviser-portal', {
  state: { username, role: 'ADVISOR', adviserId }
});

  } else {
    setError('Unknown user role.');
  }
} catch (err) {
  console.error('Login failed:', err);
  setError('Error connecting to server. Please try again later.');
}

};

  return (
    <div>
      <HeaderComponent />

      <div className="container mt-5" style={{ maxWidth: '400px' }}>
        <h2 className="text-center mb-4">Login</h2>
        <form onSubmit={handleLogin}>
          <div className="form-group mb-3">
            <label>Username</label>
            <input
              type="text"
              className="form-control"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
              placeholder="Enter username"
            />
          </div>

          <div className="form-group mb-4">
            <label>Password</label>
            <input
              type="password"
              className="form-control"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              placeholder="Enter password"
            />
          </div>

          <button type="submit" className="btn btn-dark w-100">
            Login
          </button>

          {error && <p className="text-danger mt-3 text-center">{error}</p>}
        </form>
      </div>
    </div>
  );
}

export default LoginComponent;
