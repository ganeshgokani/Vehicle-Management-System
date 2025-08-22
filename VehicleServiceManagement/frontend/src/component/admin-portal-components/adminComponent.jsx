// component/admin-portal-components/AdminComponent.jsx
import React, { useState } from 'react';
import HeaderComponent from '../headerComponent';
import SideBarComponent from './sideBarComponent';
import CustomersDataComponent from './customersDataComponent';
import ServiceRecordComponent from './serviceRecordComponent';
import WorkItemsComponent from './workItemsComponent';
import UsersComponent from './userDataComponent'; 
import InvoicesComponent from './invoiceDataComponent'; 

function AdminComponent() {
  const [activePage, setActivePage] = useState('service-records');

  const renderPage = () => {
    switch (activePage) {
      case 'customers':
        return <CustomersDataComponent />;
      case 'service-records':
        return <ServiceRecordComponent />;
      case 'work-items':
        return <WorkItemsComponent />;
      case 'users':
      return <UsersComponent />;
      case 'invoices':
         return <InvoicesComponent />;
      default:
        return <ServiceRecordComponent />;
    }
  };

  return (
    <div>
      <HeaderComponent />
      <div className="d-flex">
        <SideBarComponent onSelectPage={setActivePage} />
        <div className="flex-grow-1 p-3">
          {renderPage()}
        </div>
      </div>
    </div>
  );
}

export default AdminComponent;
