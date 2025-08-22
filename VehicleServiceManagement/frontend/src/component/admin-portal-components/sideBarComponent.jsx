// component/sideBarComponent.jsx
import React from 'react';

function SideBarComponent({ onSelectPage }) {
  return (
    <div className="bg-light p-3" style={{ width: '250px', minHeight: '100vh' }}>
      <h5>Admin Menu</h5>
      <ul className="nav flex-column">
        <li className="nav-item">
          <button className="btn " onClick={() => onSelectPage('service-records')}>Service Records</button>
        </li>
        <li className="nav-item">
          <button className="btn " onClick={() => onSelectPage('customers')}>Customers</button>
        </li>
        <li className="nav-item">
          <button className="btn" onClick={() => onSelectPage('work-items')}>Work Items</button>
        </li>
        <li className="nav-item">
          <button className="btn " onClick={() => onSelectPage('users')}>Users</button>
        </li>
        <li className="nav-item">
          <button className="btn " onClick={() => onSelectPage('invoices')}>Invoices</button>
        </li>
      </ul>
    </div>
  );
}

export default SideBarComponent;
