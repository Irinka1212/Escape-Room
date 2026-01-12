<?php
    include_once 'includes/db.php';
    $sql = "SELECT * FROM ranking WHERE alltime > 0 ORDER BY alltime ASC,hints ASC LIMIT 10";
    $result = mysqli_query($conn, $sql);
?>
<div class="container" style="display: flex; align-items: center; justify-content: center;">
<div id="scoredboard" style="background:#4c2993; width:58%;justify-content:center;display:block; border: 4px solid; border-radius:8px; margin-bottom:3vw;">
    <h1 id="heading" style="margin-bottom:0;">Класация</h1>
    <div id="order">
        <ol>
            <?php while($row = $result->fetch_assoc()): 
                $minutes = floor($row['alltime'] / 60);
                $seconds = $row['alltime'] % 60;
            ?>
                <li>
                    <?= htmlspecialchars($row['username']); ?> — 
                    <?= $minutes ?>:<?= str_pad($seconds, 2, "0", STR_PAD_LEFT); ?> мин — <?= $row['hints']; ?> подсказки
                </li>
            <?php endwhile; ?>
        </ol>
    </div>
</div>
</div>
<style>
    ol {
        display: inline-block;
        text-align: left;
        list-style-position: inside;
    }
</style>
