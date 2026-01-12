<?php
session_start();
$_SESSION = [];
session_destroy();

header("Location: login.view.php");
exit;