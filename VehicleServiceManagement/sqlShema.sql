CREATE DATABASE IF NOT EXISTS vehiclemanagement;
USE vehiclemanagement;

-- Users Table
CREATE TABLE users (
    id INT PRIMARY KEY AUTO_INCREMENT,
    username VARCHAR(50) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    role ENUM('ADMIN', 'ADVISOR') NOT NULL
);


-- Customers Table
CREATE TABLE customers (
    id INT PRIMARY KEY AUTO_INCREMENT,
    name VARCHAR(100),
    email VARCHAR(100),
    phone VARCHAR(15),
    address TEXT
);


-- Work Items Table
CREATE TABLE work_items (
    id INT PRIMARY KEY AUTO_INCREMENT,
    name VARCHAR(100),
    price DECIMAL(10, 2)
);


-- Service Records Table
CREATE TABLE service_records (
    id INT PRIMARY KEY AUTO_INCREMENT,
    vehicle_id INT,
    advisor_id INT,
    status ENUM('PENDING', 'IN_PROGRESS', 'COMPLETED'),
    scheduled_date DATE,
    completed_date DATE,
    FOREIGN KEY (vehicle_id) REFERENCES vehicles(id),
    FOREIGN KEY (advisor_id) REFERENCES users(id)
);


CREATE TABLE bill (
    id INT PRIMARY KEY AUTO_INCREMENT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    customer_name VARCHAR(100),
    service_id INT NOT NULL,
    total_amount DECIMAL(10,2) NOT NULL,
    vehicle_number VARCHAR(20),
    work_item_ids VARCHAR(255),
    FOREIGN KEY (service_id) REFERENCES service_records(id)
);


-- Admin (password = admin123)
INSERT INTO users (username, password, role) VALUES 
('admin', 'admin123', 'ADMIN');

-- Advisors (passwords = plaintext for now)
INSERT INTO users (username, password, role) VALUES 
('raj', 'raj123', 'ADVISOR'),
('sneha', 'sneha456', 'ADVISOR'),
('kumar', 'kumar789', 'ADVISOR'),
('alina', 'alina321', 'ADVISOR'),
('nikhil', 'nikhil987', 'ADVISOR');


INSERT INTO customers (name, email, phone, address) VALUES
('John Doe', 'john@example.com', '9876543210', '123 Main Street, NY'),
('Jane Smith', 'jane@example.com', '9876512345', '456 Park Avenue, LA'),
('Mark Lee', 'mark@example.com', '9988776655', '789 Elm Street, TX');


INSERT INTO work_items (name, price) VALUES
('Oil Change', 500.00),
('Brake Pad Replacement', 1200.00),
('Air Filter Replacement', 350.00),
('Wheel Alignment', 600.00),
('Battery Check', 200.00),
('Coolant Top-Up', 300.00),
('Clutch Adjustment', 800.00),
('Engine Tuning', 1500.00),
('Suspension Check', 700.00),
('AC Service', 1000.00);
