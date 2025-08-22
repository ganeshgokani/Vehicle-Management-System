import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Modal, Button, Form, Table, Badge, ButtonGroup } from 'react-bootstrap';

function AdviserTasksComponent({ adviserId }) {
  const [allRecords, setAllRecords] = useState([]);
  const [filteredRecords, setFilteredRecords] = useState([]);
  const [selectedStatus, setSelectedStatus] = useState('IN_PROGRESS');
  const [showModal, setShowModal] = useState(false);
  const [selectedRecord, setSelectedRecord] = useState(null);
  const [workItems, setWorkItems] = useState([]);
  const [selectedItems, setSelectedItems] = useState([]);
  const [totalAmount, setTotalAmount] = useState(0);

  useEffect(() => {
    fetchTasks();
    fetchWorkItems();
  }, []);

  const fetchTasks = async () => {
    const res = await axios.get(`http://localhost:8080/api/servicerecords`);
    const assigned = res.data.filter((r) => r.adviser?.id === adviserId);
    setAllRecords(assigned);
    setFilteredRecords(assigned.filter((r) => r.status === selectedStatus));
  };

  const fetchWorkItems = async () => {
    const res = await axios.get(`http://localhost:8080/api/workitems`);
    setWorkItems(res.data);
  };

  const handleSettleClick = (record) => {
    setSelectedRecord(record);
    setSelectedItems([]);
    setTotalAmount(0);
    setShowModal(true);
  };

  const handleItemSelection = (item, isChecked) => {
    let updatedItems = [...selectedItems];
    if (isChecked) {
      updatedItems.push({ ...item, quantity: 1 });
    } else {
      updatedItems = updatedItems.filter((i) => i.id !== item.id);
    }
    setSelectedItems(updatedItems);
    calculateTotal(updatedItems);
  };

  const handleQuantityChange = (itemId, quantity) => {
    const updatedItems = selectedItems.map((item) =>
      item.id === itemId ? { ...item, quantity: parseInt(quantity || 1) } : item
    );
    setSelectedItems(updatedItems);
    calculateTotal(updatedItems);
  };

  const calculateTotal = (items) => {
    const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
    setTotalAmount(total);
  };

  const handleSubmitCompletion = async () => {
    if (!selectedRecord || selectedItems.length === 0) return;

    try {
      await axios.post(`http://localhost:8080/api/bill/finalize`, {
        serviceId: selectedRecord.id,
        workItemIds: selectedItems.map((i) => i.id),
        totalAmount: totalAmount
      });

      await axios.put(`http://localhost:8080/api/servicerecords/${selectedRecord.id}/complete`);

      setShowModal(false);
      fetchTasks();
    } catch (err) {
      console.error('Error submitting completion:', err);
    }
  };

  const handleStatusFilterChange = (status) => {
    setSelectedStatus(status);
    setFilteredRecords(allRecords.filter((r) => r.status === status));
  };

  const progressCount = allRecords.filter((r) => r.status === 'IN_PROGRESS').length;
  const completedCount = allRecords.filter((r) => r.status === 'COMPLETED').length;

  return (
    <div className="page-background py-5">
      <div className="container">
        <h2 className="text-center mb-4">Adviser Assigned Tasks</h2>

        {/* Status Tabs */}
        <div className="d-flex justify-content-center mb-4">
          <ButtonGroup>
            <Button
              variant={selectedStatus === 'IN_PROGRESS' ? 'primary' : 'outline-primary'}
              onClick={() => handleStatusFilterChange('IN_PROGRESS')}
            >
              In Progress <Badge bg="light" text="dark" className="ms-2">{progressCount}</Badge>
            </Button>
            <Button
              variant={selectedStatus === 'COMPLETED' ? 'primary' : 'outline-primary'}
              onClick={() => handleStatusFilterChange('COMPLETED')}
            >
              Completed <Badge bg="light" text="dark" className="ms-2">{completedCount}</Badge>
            </Button>
          </ButtonGroup>
        </div>

        {/* Table */}
        {filteredRecords.length > 0 ? (
          <div className="card p-4 shadow table-wrapper">
            <div className="table-responsive">
              <Table className="table text-center">
                <thead className="table">
                  <tr>
                    <th>Owner Name</th>
                    <th>Vehicle Number</th>
                    <th>Created Date</th>
                    {selectedStatus === 'IN_PROGRESS' && <th>Action</th>}
                  </tr>
                </thead>
                <tbody>
                  {filteredRecords.map((record) => (
                    <tr key={record.id} className="bg-white shadow-sm">
                      <td>{record.customer?.name}</td>
                      <td>{record.vehicleNumber}</td>
                      <td>{new Date(record.createdAt).toLocaleDateString()}</td>
                      {selectedStatus === 'IN_PROGRESS' && (
                        <td>
                          <Button
                            variant="success"
                            onClick={() => handleSettleClick(record)}
                          >
                            Settle & Complete
                          </Button>
                        </td>
                      )}
                    </tr>
                  ))}
                </tbody>
              </Table>
            </div>
          </div>
        ) : (
          <p className="text-center">No {selectedStatus === 'IN_PROGRESS' ? 'in-progress' : 'completed'} tasks.</p>
        )}

        {/* Completion Modal */}
        <Modal size="lg" show={showModal} onHide={() => setShowModal(false)}>
          <Modal.Header closeButton>
            <Modal.Title>Settle & Complete</Modal.Title>
          </Modal.Header>
          <Modal.Body>
            <h5>Select Work Items</h5>
            <Table bordered hover>
              <thead>
                <tr>
                  <th>Select</th>
                  <th>Item Name</th>
                  <th>Price</th>
                  <th>Quantity</th>
                </tr>
              </thead>
              <tbody>
                {workItems.map((item) => {
                  const selected = selectedItems.find((i) => i.id === item.id);
                  return (
                    <tr key={item.id}>
                      <td>
                        <Form.Check
                          type="checkbox"
                          checked={!!selected}
                          onChange={(e) =>
                            handleItemSelection(item, e.target.checked)
                          }
                        />
                      </td>
                      <td>{item.name}</td>
                      <td>₹{item.price}</td>
                      <td>
                        {selected ? (
                          <Form.Control
                            type="number"
                            value={selected.quantity}
                            min={1}
                            onChange={(e) =>
                              handleQuantityChange(item.id, e.target.value)
                            }
                          />
                        ) : (
                          '-'
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </Table>
            <h5>Total Amount: ₹{totalAmount}</h5>
          </Modal.Body>
          <Modal.Footer>
            <Button variant="secondary" onClick={() => setShowModal(false)}>
              Cancel
            </Button>
            <Button variant="primary" onClick={handleSubmitCompletion}>
              Submit & Mark Completed
            </Button>
          </Modal.Footer>
        </Modal>
      </div>
    </div>
  );
}

export default AdviserTasksComponent;
