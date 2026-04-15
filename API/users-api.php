<?php
session_start();
header('Content-Type: application/json; charset=utf-8');
require_once __DIR__ . '/../CONFIG/connection.php';

try {
	$pdo = getPDO();
} catch (Throwable $e) {
	// Log the detailed error for debugging and return a safe JSON response.
	$logDir = __DIR__ . '/../logs';
	if (!is_dir($logDir)) { @mkdir($logDir, 0755, true); }
	@file_put_contents($logDir . '/db_errors.log', sprintf("[%s] users-api getPDO failed: %s\n", date('Y-m-d H:i:s'), $e->getMessage()), FILE_APPEND | LOCK_EX);

	// Return a JSON error but keep HTTP 200 to avoid browser showing an Internal Server Error
	// (the front-end can still show a user-friendly message based on `success: false`).
	echo json_encode(['success' => false, 'message' => 'Server error']);
	exit;
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
	echo json_encode(['success' => false, 'message' => 'Invalid request method']);
	exit;
}

$username = trim($_POST['username'] ?? '');
$password = $_POST['password'] ?? '';

if ($username === '') {
	echo json_encode(['success' => false, 'message' => 'Username is required', 'field' => 'username']);
	exit;
}

if ($password === '') {
	echo json_encode(['success' => false, 'message' => 'Password is required', 'field' => 'password']);
	exit;
}

try {
	// `users` table uses `code` as the primary key. Select it aliased as `id`
	// so the rest of the code can continue to use `$user['id']`.
	$stmt = $pdo->prepare('SELECT code AS id, username, password FROM users WHERE username = :username LIMIT 1');
	$stmt->execute(['username' => $username]);
	$user = $stmt->fetch();

	if (!$user) {
		echo json_encode(['success' => false, 'message' => 'Invalid username or password', 'field' => 'password']);
		exit;
	}

	// If stored password is a hash, verify it. If it's plain text (legacy), allow login
	// and re-hash the password for security.
	$isVerified = false;
	if (password_verify($password, $user['password'])) {
		$isVerified = true;
	} elseif (hash_equals($password, $user['password'])) {
		// Plain-text match (legacy). Re-hash and update the DB.
		$isVerified = true;
		try {
			$newHash = password_hash($password, PASSWORD_DEFAULT);
			$uStmt = $pdo->prepare('UPDATE users SET password = :hash WHERE code = :id');
			$uStmt->execute(['hash' => $newHash, 'id' => $user['id']]);
		} catch (PDOException $e) {
			// Log but continue to allow login
			$logDir = __DIR__ . '/../logs';
			if (!is_dir($logDir)) {@mkdir($logDir, 0755, true);} 
			@file_put_contents($logDir . '/db_errors.log', sprintf("[%s] Password rehash failed: %s\n", date('Y-m-d H:i:s'), $e->getMessage()), FILE_APPEND | LOCK_EX);
		}
	}

	if ($isVerified) {
		$_SESSION['user_id'] = $user['id'];
		$_SESSION['username'] = $user['username'];
		echo json_encode(['success' => true, 'username' => $user['username'], 'id' => $user['id']]);
		exit;
	} else {
		echo json_encode(['success' => false, 'message' => 'Invalid username or password', 'field' => 'password']);
		exit;
	}
} catch (PDOException $e) {
	// Log detailed DB error and return a safe JSON response without HTTP 500
	$logDir = __DIR__ . '/../logs';
	if (!is_dir($logDir)) { @mkdir($logDir, 0755, true); }
	@file_put_contents($logDir . '/db_errors.log', sprintf("[%s] users-api query failed: %s\n", date('Y-m-d H:i:s'), $e->getMessage()), FILE_APPEND | LOCK_EX);

	echo json_encode(['success' => false, 'message' => 'Server error']);
	exit;
}

?>
