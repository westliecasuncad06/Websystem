<?php
// create a connection to database using PDO (returns a PDO via getPDO())
declare(strict_types=1);

// Edit these constants for your local environment if needed.
if (!defined('DB_HOST')) define('DB_HOST', '127.0.0.1');
if (!defined('DB_NAME')) define('DB_NAME', 'websystem');
if (!defined('DB_USER')) define('DB_USER', 'root');
if (!defined('DB_PASS')) define('DB_PASS', '');

function getPDO(): PDO
{
	static $pdo = null;
	if ($pdo instanceof PDO) {
		return $pdo;
	}

	$dsn = sprintf('mysql:host=%s;dbname=%s;charset=utf8mb4', DB_HOST, DB_NAME);
	$options = [
		PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
		PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
		PDO::ATTR_EMULATE_PREPARES => false,
	];

	try {
		$pdo = new PDO($dsn, DB_USER, DB_PASS, $options);
		return $pdo;
	} catch (PDOException $e) {
		// Log the detailed error for debugging (not shown to users)
		$logDir = __DIR__ . '/../logs';
		if (!is_dir($logDir)) {
			@mkdir($logDir, 0755, true);
		}
		$logFile = $logDir . '/db_errors.log';
		$msg = sprintf("[%s] DB connection failed: %s\n", date('Y-m-d H:i:s'), $e->getMessage());
		@file_put_contents($logFile, $msg, FILE_APPEND | LOCK_EX);

		// Rethrow the exception so callers can decide how to respond.
		throw $e;
	}
}
