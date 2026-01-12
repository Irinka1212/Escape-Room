<!DOCTYPE html>
<html lang="bg">
<head>
    <meta charset="UTF-8">
    <title>Вход</title>

    <link rel="stylesheet" href="../css/login.css">
    <link rel="icon" type="image/png" href="../graphics/media/logo.png">
    <link href="https://fonts.googleapis.com/css2?family=Open+Sans&display=swap" rel="stylesheet">
</head>
<body>
    <div id="loading-screen">
        <div id="loader">
        <img src="graphics/rooms/kitchen/teddy.png">
        </div>
    </div>
    <div id="login-screen" class="login-box">
        <div>
            <img src="../graphics/media/logo.png" draggable="false">
            <h1>Вход</h1>
            <?php if (!empty($error)): ?>
                <div class="error"><?= htmlspecialchars($error) ?></div>
            <?php endif; ?>
            <form method="post" action="login.php">
                <input type="text" name="username" placeholder="Потребителско име" required>
                <input type="password" name="password" placeholder="Парола" required>
                <button type="submit">Влизане</button>
            </form>
            <div class="links">
                <p>Нямате акаунт? <a href="register.view.php">Регистрация</a></p>
            </div>
        </div>
</body>
</html>