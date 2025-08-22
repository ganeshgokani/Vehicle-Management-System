import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Modal, Button, Form, Table } from 'react-bootstrap';

function ServiceRecordComponent() {
  const [customers, setCustomers] = useState([]);
  const [advisors, setAdvisors] = useState([]);
  const [records, setRecords] = useState([]);
  const [statusCounts, setStatusCounts] = useState({ PENDING: 0, IN_PROGRESS: 0, COMPLETED: 0 });
  const [showModal, setShowModal] = useState(false);
  const [selectedCustomer, setSelectedCustomer] = useState(null);
  const [selectedVehicle, setSelectedVehicle] = useState('');
  const [selectedStatus, setSelectedStatus] = useState('ALL'); // <-- NEW: filter state

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    const customerRes = await axios.get('http://localhost:8080/api/customers');
    const advisorRes = await axios.get('http://localhost:8080/api/users/advisors');
    const recordRes = await axios.get('http://localhost:8080/api/servicerecords');

    const records = recordRes.data;
    const counts = { PENDING: 0, IN_PROGRESS: 0, COMPLETED: 0 };

    records.forEach(record => {
      counts[record.status] = (counts[record.status] || 0) + 1;
    });

    setCustomers(customerRes.data);
    setAdvisors(advisorRes.data.filter(user => user.role === 'ADVISOR'));
    setRecords(records);
    setStatusCounts(counts);
  };

  const handleCreateRecord = async () => {
    if (!selectedCustomer) return;
    const data = {
      customerId: selectedCustomer.id,
      vehicleNumber: selectedCustomer.vehicleNumber,
      contactNo: selectedCustomer.phone,
      status: 'PENDING',
      adviserId: null
    };
    await axios.post('http://localhost:8080/api/servicerecords', data);
    setShowModal(false);
    fetchData();
  };

  const handleAssignAdvisor = async (recordId, adviserId) => {
    await axios.put(`http://localhost:8080/api/servicerecords/${recordId}/assign`, {
      adviserId: adviserId,
      status: 'IN_PROGRESS'
    });
    fetchData();
  };

  const filteredRecords =
    selectedStatus === 'ALL'
      ? records
      : records.filter(record => record.status === selectedStatus);

  return (
    <div className="page-background py-5">
      {/* Status Cards */}
     

      <div className="container">


         <div className="row my-4">
        <div className="col-md-4">
          <div
            className="card text-white bg-danger shadow-sm cursor-pointer"
            onClick={() => setSelectedStatus('PENDING')}
            style={{ cursor: 'pointer' }}
          >
            <div className="card-body">
              <h5 className="card-title">Pending</h5>
              <p className="card-text fs-4">{statusCounts.PENDING}</p>
            </div>
          </div>
        </div>
        <div className="col-md-4">
          <div
            className="card text-white bg-primary shadow-sm cursor-pointer"
            onClick={() => setSelectedStatus('IN_PROGRESS')}
            style={{ cursor: 'pointer' }}
          >
            <div className="card-body">
              <h5 className="card-title">In Progress</h5>
              <p className="card-text fs-4">{statusCounts.IN_PROGRESS}</p>
            </div>
          </div>
        </div>
        <div className="col-md-4">
          <div
            className="card text-white bg-success shadow-sm cursor-pointer"
            onClick={() => setSelectedStatus('COMPLETED')}
            style={{ cursor: 'pointer' }}
          >
            <div className="card-body">
              <h5 className="card-title">Completed</h5>
              <p className="card-text fs-4">{statusCounts.COMPLETED}</p>
            </div>
          </div>
        </div>
      </div>


        <div className="d-flex justify-content-between align-items-center mb-3">
          <h2 className="mb-0">Service Records</h2>
          <Button className="btn btn-secondary" onClick={() => setShowModal(true)}>
            Create New Service Record
          </Button>
        </div>

        <div className="card p-4 shadow table-wrapper">
          {filteredRecords.length > 0 ? (
            <div className="table-responsive">
              <Table className="table text-center">
                <thead>
                  <tr>
                    <th>Owner Name</th>
                    <th>Vehicle Number</th>
                    <th>Contact No</th>
                    <th>Status</th>
                    <th>Adviser Name</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredRecords.map((record) => (
                    <tr key={record.id} className="customer-row bg-white shadow-sm">
                      <td>{record.customer?.name}</td>
                      <td>{record.vehicleNumber}</td>
                      <td>{record.contactNo}</td>
                      <td
                        className="fw-bold text-white text-center"
                        style={{
                          backgroundColor:
                            record.status === 'PENDING'
                              ? '#dc3545'
                              : record.status === 'IN_PROGRESS'
                              ? '#007bff'
                              : '#28a745',
                          borderRadius: '0.25rem',
                          padding: '0.5rem'
                        }}
                      >
                        {record.status}
                      </td>
                      <td>
                        {record.status === 'PENDING' ? (
                          <Form.Select
                            onChange={(e) =>
                              handleAssignAdvisor(record.id, e.target.value)
                            }
                            defaultValue=""
                          >
                            <option value="">Assign Adviser</option>
                            {advisors.map((a) => (
                              <option key={a.id} value={a.id}>
                                {a.username}
                              </option>
                            ))}
                          </Form.Select>
                        ) : (
                          record.adviser?.username || 'None'
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </Table>
            </div>
          ) : (
            <p className="text-center">No service records available.</p>
          )}
        </div>

        {/* Modal for Creating Record */}
        <Modal show={showModal} onHide={() => setShowModal(false)}>
          <Modal.Header closeButton>
            <Modal.Title>Select Customer</Modal.Title>
          </Modal.Header>
          <Modal.Body>
            <Form.Select
              onChange={(e) => {
                const customer = customers.find(
                  (c) => c.vehicleNumber === e.target.value
                );
                setSelectedCustomer(customer);
                setSelectedVehicle(e.target.value);
              }}
              value={selectedVehicle}
            >
              <option value="">Select Vehicle Number</option>
              {customers.map((c) => (
                <option key={c.id} value={c.vehicleNumber}>
                  {c.vehicleNumber} - {c.name}
                </option>
              ))}
            </Form.Select>
          </Modal.Body>
          <Modal.Footer>
            <Button variant="secondary" onClick={() => setShowModal(false)}>
              Cancel
            </Button>
            <Button
              variant="success"
              onClick={handleCreateRecord}
              disabled={!selectedCustomer}
            >
              Create Record
            </Button>
          </Modal.Footer>
        </Modal>
      </div>
    </div>
  );
}

export default ServiceRecordComponent;
