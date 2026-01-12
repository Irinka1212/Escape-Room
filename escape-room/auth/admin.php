<?php
session_start();

if (!isset($_SESSION['username']) || $_SESSION['role'] !== 'admin') {
    http_response_code(403);
    echo "<h1>Достъпът е отказан</h1>";
    exit;
}

include_once '../includes/db.php';

$stmt = $conn->prepare("SELECT id, email, username, role FROM users");
$stmt->execute();
$result = $stmt->get_result();
$users = $result->fetch_all(MYSQLI_ASSOC);

require 'admin.view.php';