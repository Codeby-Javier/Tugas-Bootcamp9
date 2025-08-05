<?php
// Database connection
$host = 'localhost';
$dbname = 'e_commerce_db';
$username = 'root';
$password = '';

try {
    $pdo = new PDO("mysql:host=$host;dbname=$dbname", $username, $password);
    $pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
} catch (PDOException $e) {
    die("Connection failed: " . $e->getMessage());
}

// Handle actions based on the request
$action = $_GET['action'] ?? '';

switch ($action) {
    case 'read':
        readProducts($pdo);
        break;
    case 'create':
        createProduct($pdo);
        break;
    case 'get':
        getProductById($pdo);
        break;
    case 'update':
        updateProduct($pdo);
        break;
    case 'delete':
        deleteProduct($pdo);
        break;
    default:
        http_response_code(400);
        echo json_encode(['success' => false, 'message' => 'Invalid action']);
        break;
}

// Function to read all products
function readProducts($pdo) {
    $stmt = $pdo->query('SELECT * FROM products');
    $products = $stmt->fetchAll(PDO::FETCH_ASSOC);
    echo json_encode(['success' => true, 'data' => $products]);
}

// Function to create a new product
function createProduct($pdo) {
    $data = json_decode(file_get_contents('php://input'), true);
    $name = $data['name'];
    $price = $data['price'];
    $description = $data['description'];

    $stmt = $pdo->prepare('INSERT INTO products (name, price, description) VALUES (?, ?, ?)');
    $result = $stmt->execute([$name, $price, $description]);

    echo json_encode(['success' => $result]);
}

// Function to get a product by ID
function getProductById($pdo) {
    $id = $_GET['id'];
    $stmt = $pdo->prepare('SELECT * FROM products WHERE id = ?');
    $stmt->execute([$id]);
    $product = $stmt->fetch(PDO::FETCH_ASSOC);

    if ($product) {
        echo json_encode(['success' => true, 'data' => $product]);
    } else {
        echo json_encode(['success' => false, 'message' => 'Product not found']);
    }
}

// Function to update a product
function updateProduct($pdo) {
    $id = $_GET['id'];
    $data = json_decode(file_get_contents('php://input'), true);
    $name = $data['name'];
    $price = $data['price'];
    $description = $data['description'];

    $stmt = $pdo->prepare('UPDATE products SET name = ?, price = ?, description = ? WHERE id = ?');
    $result = $stmt->execute([$name, $price, $description, $id]);

    echo json_encode(['success' => $result]);
}

// Function to delete a product
function deleteProduct($pdo) {
    $id = $_GET['id'];
    $stmt = $pdo->prepare('DELETE FROM products WHERE id = ?');
    $result = $stmt->execute([$id]);

    echo json_encode(['success' => $result]);
}
?>