<?php
include_once 'includes/db.php';
header('Content-Type: application/json');

$data = json_decode(file_get_contents('php://input'), true);

$username  = trim($data['username'] ?? '');
$alltime   = (int)($data['alltime'] ?? 0);
$hints     = (int)($data['hints'] ?? 0);
$fruitbowl = (int)($data['fruitbowl'] ?? 0);

if (!$username || $alltime <= 0) {
    echo json_encode(['success'=>false,'message'=>'Invalid data']);
    exit;
}

$stmt = $conn->prepare("
  INSERT INTO ranking (username, alltime, hints, fruitbowl, finished_at)
  VALUES (?, ?, ?, ?, NOW())
");
$stmt->bind_param("siii", $username, $alltime, $hints, $fruitbowl);
$stmt->execute();
$stmt->close();

echo json_encode(['success'=>true,'message'=>'Score saved']);
$conn->close();