<?php
session_start();
include_once '../includes/db.php';

$error = '';

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $email = trim($_POST['email']);
    $username = trim($_POST['username']);
    $password = $_POST['password'];

    if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
        $error = "Невалиден имейл";
        require 'register.view.php';
        exit;
    }

    if (strlen($username) < 3 || strlen($password) < 4) {
        $error = "Потребителското име или паролата са твърде къси";
        require 'register.view.php';
        exit;
    }

    $stmt = $conn->prepare("SELECT id FROM users WHERE email = ? OR username = ?");
    $stmt->bind_param("ss", $email, $username);
    $stmt->execute();
    $result = $stmt->get_result();

    if ($result->num_rows > 0) {
        $error = "Потребителското име или имейл вече съществува";
        require 'register.view.php';
        exit;
    }

    $hashed = password_hash($password, PASSWORD_DEFAULT);

    $stmt = $conn->prepare("INSERT INTO users (email, username, password, role) VALUES (?, ?, ?, 'player')");
    $stmt->bind_param("sss", $email, $username, $hashed);

    if ($stmt->execute()) {
        $_SESSION['username'] = $username;
        $_SESSION['role'] = 'player';
        header("Location: ../index.php");
        exit;
    } else {
        $error = "Възникна грешка при регистрацията";
    }
}

require 'register.view.php';