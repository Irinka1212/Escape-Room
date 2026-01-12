<!DOCTYPE html>
<html lang="bg">
<head>
    <meta charset="UTF-8">
    <title>Регистрация | Escape Room</title>

    <link rel="stylesheet" href="../css/register.css">
    <link rel="icon" type="image/png" href="../graphics/media/logo.png">
    <link href="https://fonts.googleapis.com/css2?family=Open+Sans&display=swap" rel="stylesheet">
</head>
<body>
    <div id="loading-screen">
        <div id="loader">
        <img src="graphics/rooms/kitchen/teddy.png">
        </div>
    </div>
    <div id="register-screen" class="register-box">
        <div>
            <img src="../graphics/media/logo.png" draggable="false">
            <h1>Регистрация</h1>
            <?php if (!empty($error)): ?>
                <div class="error"><?= htmlspecialchars($error) ?></div>
            <?php endif; ?>
            <form method="post" action="register.php">
                <input type="email" name="email" placeholder="Имейл" required>
                <input type="text" name="username" placeholder="Потребителско име" required>
                <input type="password" name="password" placeholder="Парола" required>
                <button type="submit">Регистрация</button>
            </form>
            <div class="links">
                <p>Вече имате акаунт? <a href="login.view.php">Вход</a></p>
            </div>
        </div>
</body>
</html>