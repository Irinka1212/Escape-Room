<?php
include_once 'includes/db.php';
header('Content-Type: application/json');

$sql = "SELECT * FROM game_config";
$result = $conn->query($sql);

$config = [];

while($row = $result->fetch_assoc()) {
    $itemId = $row['item'];

    $config[$itemId] = [
        'room' => $row['room'],
        'requires' => $row['requirement'] ?: null,
        'removeItems' => $row['reward'] === 'remove' ? [$row['requires']] : [],
        'changeImage' => $row['reward'] === 'changeImage' ? ['target' => $itemId, 'src' => $row['image']] : null,
        'changeRoomStyle' => $row['reward'] === 'changeRoom' ? ['target' => $row['room'], 'style' => 'brightness(100%)'] : null,
        'fruitBowl' => $row['type'] === 'fruitBowl'
    ];
}

echo json_encode($config);
$conn->close();
?>