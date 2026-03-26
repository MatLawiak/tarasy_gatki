<?php
// ============================================================
//  TARASY GĄSKI — KONFIGURACJA PANELU ADMINA
//  Wygenerowano automatycznie. Zmień hasło po pierwszym logowaniu.
// ============================================================

define('ADMIN_EMAIL', 'admin@tarasygaski.pl');

// Hasło: Rv@QQwMgRFYo  (bcrypt hash — WYGENERUJ NOWY NA SERWERZE!)
// Uruchom: /admin/gen_hash.php  aby wygenerować hash na serwerze
define('ADMIN_PASSWORD_HASH', '$2y$10$PLACEHOLDER_WYGENERUJ_NA_SERWERZE_gen_hash_php');

define('DATA_FILE', __DIR__ . '/../data/data.json');
define('UPLOAD_DIR', __DIR__ . '/../images/');
define('CSV_DIR',    __DIR__ . '/../dane-gov/');

define('SESSION_NAME', 'tg_admin_session');
define('MAX_LOGIN_ATTEMPTS', 5);
define('LOCKOUT_MINUTES', 15);
