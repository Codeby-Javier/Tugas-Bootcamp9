-- Membuat database
CREATE DATABASE IF NOT EXISTS e_commerce_db;

-- Menggunakan database
USE e_commerce_db;

-- Membuat tabel products
CREATE TABLE IF NOT EXISTS products (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    price DECIMAL(10, 2) NOT NULL,
    description TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Menambahkan data dummy
INSERT INTO products (name, price, description) VALUES
('Laptop', 1500000, 'Laptop high-performance'),
('Smartphone', 800000, 'Smartphone terbaru'),
('Headphones', 500000, 'Headphones wireless');