<?php
// Plik jednorazowy — usuń po użyciu!
$hash = password_hash('Rv@QQwMgRFYo', PASSWORD_BCRYPT);
$ok   = password_verify('Rv@QQwMgRFYo', $hash);
echo '<pre>';
echo 'Hash dla Rv@QQwMgRFYo: ' . $hash . PHP_EOL;
echo 'Weryfikacja: ' . ($ok ? 'OK ✓' : 'BŁĄD ✗') . PHP_EOL;
echo '</pre>';
