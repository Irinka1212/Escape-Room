CREATE DATABASE escape_room;

USE escape_room;

CREATE TABLE ranking (
    id INT AUTO_INCREMENT PRIMARY KEY,
    username VARCHAR(50) NOT NULL,
    alltime INT NOT NULL,         
    hints INT DEFAULT 0,
    fruitbowl INT DEFAULT 0,
    finished_at DATETIME DEFAULT CURRENT_TIMESTAMP
);


CREATE TABLE game_progress (
    id INT AUTO_INCREMENT PRIMARY KEY,
    username VARCHAR(50) NOT NULL,
    room VARCHAR(50),
    items_collected TEXT,
    hints_used INT DEFAULT 0,
    fruitbowl INT DEFAULT 0,
    start_time DATETIME,
    last_update DATETIME DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE game_config (
    id INT AUTO_INCREMENT PRIMARY KEY,
    room VARCHAR(50),
    item VARCHAR(50),
    requirement VARCHAR(50),
    reward VARCHAR(50),
    image VARCHAR(255),
    type VARCHAR(50)
);

CREATE TABLE users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    username VARCHAR(50) UNIQUE NOT NULL,
    email VARCHAR(100),
    password VARCHAR(255) NOT NULL,
    role ENUM('player', 'admin') DEFAULT 'player',
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);