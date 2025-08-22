import React, { useState, useEffect } from "react";
import axios from "axios";
import "./css/WorkItems.css";

const WorkItemsComponent = () => {
  const [items, setItems] = useState([]);
  const [modalType, setModalType] = useState(null); // 'add' | 'edit' | 'delete'
  const [currentItem, setCurrentItem] = useState({ id: null, name: "", price: "" });

  useEffect(() => {
    fetchItems();
  }, []);

  const fetchItems = () => {
    axios
      .get("http://localhost:8080/api/workitems")
      .then((res) => setItems(res.data))
      .catch((err) => console.error("Error fetching items:", err));
  };

  const openModal = (type, item = { id: null, name: "", price: "" }) => {
    setCurrentItem(item);
    setModalType(type);
  };

  const closeModal = () => {
    setModalType(null);
    setCurrentItem({ id: null, name: "", price: "" });
  };

  const handleChange = (e) => {
    setCurrentItem({ ...currentItem, [e.target.name]: e.target.value });
  };

  const handleAdd = () => {
    axios
      .post("http://localhost:8080/api/workitems", currentItem)
      .then(() => {
        fetchItems();
        closeModal();
      })
      .catch((err) => console.error("Add failed:", err));
  };

  const handleEdit = () => {
    axios
      .put(`http://localhost:8080/api/workitems/${currentItem.id}`, currentItem)
      .then(() => {
        fetchItems();
        closeModal();
      })
      .catch((err) => console.error("Edit failed:", err));
  };

  const handleDelete = () => {
    axios
      .delete(`http://localhost:8080/api/workitems/${currentItem.id}`)
      .then(() => {
        fetchItems();
        closeModal();
      })
      .catch((err) => console.error("Delete failed:", err));
  };

  return (
    <div className="work-container ">
      <h2 className="text-center">Work Items</h2>
     
      
      <div className="work-table w-50  mx-auto">

         <button className="btn btn-primary mb-3 " onClick={() => openModal("add")}>
        Add Work Item
      </button>
        {items.map((item) => (
          <div className="work-row shadow-sm" key={item.id}>
            <div className="work-col">{item.name}</div>
            <div className="work-col">₹ {item.price}</div>
            <div className="work-actions">
              <button className="btn btn-warning me-2" onClick={() => openModal("edit", item)}>Edit</button>
              <button className="btn btn-danger" onClick={() => openModal("delete", item)}>Delete</button>
            </div>
          </div>
        ))}
      </div>

      {/* Modal */}
      {modalType && (
        <div className="modal show fade d-block" tabIndex="-1">
          <div className="modal-dialog">
            <div className="modal-content">
              <div className={`modal-header ${modalType === "delete" ? "bg-danger" : "bg-primary"} text-white`}>
                <h5 className="modal-title">
                  {modalType === "add" ? "Add Work Item" :
                   modalType === "edit" ? "Edit Work Item" : "Confirm Delete"}
                </h5>
              </div>
              <div className="modal-body">
                {modalType === "delete" ? (
                  <p>Are you sure you want to delete <strong>{currentItem.name}</strong>?</p>
                ) : (
                  <>
                    <div className="mb-3">
                      <label className="form-label">Name</label>
                      <input type="text" className="form-control" name="name" value={currentItem.name} onChange={handleChange} />
                    </div>
                    <div className="mb-3">
                      <label className="form-label">Price</label>
                      <input type="number" className="form-control" name="price" value={currentItem.price} onChange={handleChange} />
                    </div>
                  </>
                )}
              </div>
              <div className="modal-footer">
                <button className="btn btn-secondary" onClick={closeModal}>Cancel</button>
                {modalType === "add" && <button className="btn btn-success" onClick={handleAdd}>Add</button>}
                {modalType === "edit" && <button className="btn btn-primary" onClick={handleEdit}>Update</button>}
                {modalType === "delete" && <button className="btn btn-danger" onClick={handleDelete}>Delete</button>}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default WorkItemsComponent;
