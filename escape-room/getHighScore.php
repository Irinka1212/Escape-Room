<?php
include_once 'includes/db.php';
header('Content-Type: application/json');

$username = $_GET['username'] ?? '';

if (!$username) {
    echo json_encode(['success' => false]);
    exit;
}

$stmt = $conn->prepare("
    SELECT MIN(alltime) AS best_time
    FROM ranking
    WHERE username = ?
");
$stmt->bind_param("s", $username);
$stmt->execute();
$result = $stmt->get_result()->fetch_assoc();

$bestTime = $result['best_time'] ?? null;

echo json_encode([
    'success' => true,
    'best_time' => $bestTime
]);

$stmt->close();
$conn->close();