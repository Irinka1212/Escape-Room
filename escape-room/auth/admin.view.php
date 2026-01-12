<!DOCTYPE html>
<html lang="bg">
<head>
    <meta charset="UTF-8">
    <title>Админ Панел</title>
    <link rel="stylesheet" href="../css/admin.css">
</head>
<body>
    <div id="admin-container">
        <div class="admin-box">
            <h1>Админ Панел</h1>
            <p>Добре дошли, <?= htmlspecialchars($_SESSION['username']) ?></p>
            <a href="../index.php"><button>Назад</button></a>

            <h2>Потребители</h2>
            <table>
                <tr>
                    <th>ID</th>
                    <th>Имейл</th>
                    <th>Потребителско име</th>
                    <th>Роля</th>
                </tr>
                <?php foreach ($users as $user): ?>
                <tr>
                    <td><?= htmlspecialchars($user['id']) ?></td>
                    <td><?= htmlspecialchars($user['email']) ?></td>
                    <td><?= htmlspecialchars($user['username']) ?></td>
                    <td><?= htmlspecialchars($user['role']) ?></td>
                </tr>
                <?php endforeach; ?>
            </table>
        </div>
    </div>
</body>
</html>