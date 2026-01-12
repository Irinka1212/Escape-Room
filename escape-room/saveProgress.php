<?php
session_start();
header('Content-Type: application/json');
include_once 'includes/db.php';

$data = json_decode(file_get_contents('php://input'), true);

$username   = $data['username'] ?? null;
$room       = $data['room'] ?? null;
$item       = $data['item'] ?? null;
$hints      = intval($data['hints'] ?? 0);
$fruitbowl  = intval($data['fruitbowl'] ?? 0);
$start_time = $data['start_time'] ?? null;

if (!$username || !$room) {
    echo json_encode(['success' => false, 'message' => 'Invalid data']);
    exit;
}

$stmt = $conn->prepare("SELECT items_collected, start_time FROM game_progress WHERE username=?");
$stmt->bind_param("s", $username);
$stmt->execute();
$result = $stmt->get_result();

$items = [];
$dbStartTime = null;

if ($row = $result->fetch_assoc()) {
    $items = json_decode($row['items_collected'], true) ?? [];
    $dbStartTime = $row['start_time'];
}

if ($item && !in_array($item, $items)) {
    $items[] = $item;
}

$items_json = json_encode($items);
$start_time = $dbStartTime ?? date('Y-m-d H:i:s');

if ($result->num_rows > 0) {
    $stmt = $conn->prepare("
        UPDATE game_progress 
        SET room=?, items_collected=?, hints_used=?, fruitbowl=?, last_update=NOW()
        WHERE username=?
    ");
    $stmt->bind_param("ssiii", $room, $items_json, $hints, $fruitbowl, $username);
} else {
    $stmt = $conn->prepare("
        INSERT INTO game_progress 
        (username, room, items_collected, hints_used, fruitbowl, start_time)
        VALUES (?,?,?,?,?,?)
    ");
    $stmt->bind_param("ssiiis", $username, $room, $items_json, $hints, $fruitbowl, $start_time);
}

$stmt->execute();

echo json_encode(['success' => true]);