<?php
    session_start();
?>
<!DOCTYPE html>
<html lang="en">
<head>
    <title>Избягай от стаята</title>
    <script>
        <?php if (isset($_SESSION['username'])): ?>
            window.CURRENT_USER = {
                username: "<?= htmlspecialchars($_SESSION['username']) ?>",
                role: "<?= $_SESSION['role'] ?>"
            };
        <?php else: ?>
            window.CURRENT_USER = null;
        <?php endif; ?>
    </script>

    <script src="https://cdnjs.cloudflare.com/ajax/libs/jquery/3.5.1/jquery.min.js"></script>
    <script src="js/script.js"></script>

    <link rel="stylesheet" href="css/style.css">
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/5.13.1/css/all.min.css">

    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
</head>
<body>
<?php if (!isset($_SESSION['username'])): ?>
    <div style="text-align:center; margin-top:100px;">
        <h1>Избягай от стаята</h1>
        <p>Моля, влезте или се регистрирайте</p>

        <a href="auth/login.php"><button>Вход</button></a>
        <a href="auth/register.php"><button>Регистрация</button></a>
    </div>
<?php else: ?>
    <div style="position:absolute; top:10px; right:10px;">
        <?php if ($_SESSION['role'] === 'admin'): ?>
            <a href="auth/admin.php">Users |</a>
        <?php endif; ?>
        Здравейте, <strong><?= htmlspecialchars($_SESSION['username']) ?></strong>
        | <a href="auth/logout.php"> Изход</a>
    </div>
    <div id="loading-screen">
        <div id="loader">
            <img src="graphics/rooms/kitchen/teddy.png">
        </div>
    </div>
    <div id="content">
        <div class="inner-width">
            <div id="fullscreen-area">
                <div id="game-container">
                    <iframe
                        id="game-frame"
                        src="game.view.php"
                        allowfullscreen
                        scrolling="no">
                    </iframe>
                </div>
                <div id="gameplay-options">
                    <button id="reload-btn" onclick="reloadGame()">
                        <i class="fas fa-redo"></i>
                    </button>
                    <button id="fullscreen-btn" onclick="toggleFullscreen()">
                        <i class="fas fa-expand" id="fullscreen-icon"></i>
                    </button>
                </div>
            </div>
        </div>
    </div>
    <div id="scoreBoard">
        <?php require 'ranking.php'; ?>
    </div>
<?php endif; ?>
</body>
</html>