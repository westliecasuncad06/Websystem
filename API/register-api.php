<?php
header('Content-Type: application/json; charset=utf-8');
require_once __DIR__ . '/../CONFIG/connection.php';

try {
    $pdo = getPDO();
} catch (Throwable $e) {
    $logDir = __DIR__ . '/../logs';
    if (!is_dir($logDir)) { @mkdir($logDir, 0755, true); }
    @file_put_contents($logDir . '/db_errors.log', sprintf("[%s] register-api getPDO failed: %s\n", date('Y-m-d H:i:s'), $e->getMessage()), FILE_APPEND | LOCK_EX);
    echo json_encode(['success' => false, 'message' => 'Server error']);
    exit;
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    echo json_encode(['success' => false, 'message' => 'Invalid request method']);
    exit;
}

$firstName = trim($_POST['first_name'] ?? '');
$lastName  = trim($_POST['last_name'] ?? '');
$email     = trim($_POST['email'] ?? '');
$username  = trim($_POST['username'] ?? '');
$password  = $_POST['password'] ?? '';

// Validation
if ($firstName === '') {
    echo json_encode(['success' => false, 'message' => 'First name is required', 'field' => 'firstName']);
    exit;
}
if ($lastName === '') {
    echo json_encode(['success' => false, 'message' => 'Last name is required', 'field' => 'lastName']);
    exit;
}
if ($email === '' || !filter_var($email, FILTER_VALIDATE_EMAIL)) {
    echo json_encode(['success' => false, 'message' => 'Valid email is required', 'field' => 'email']);
    exit;
}
if ($username === '' || strlen($username) < 3) {
    echo json_encode(['success' => false, 'message' => 'Username must be at least 3 characters', 'field' => 'regUsername']);
    exit;
}
if (strlen($password) < 6) {
    echo json_encode(['success' => false, 'message' => 'Password must be at least 6 characters', 'field' => 'regPassword']);
    exit;
}

try {
    // Check if username already exists
    $stmt = $pdo->prepare('SELECT code FROM users WHERE username = :username LIMIT 1');
    $stmt->execute(['username' => $username]);
    if ($stmt->fetch()) {
        echo json_encode(['success' => false, 'message' => 'Username already taken', 'field' => 'regUsername']);
        exit;
    }

    // Check if email already exists
    $stmt = $pdo->prepare('SELECT code FROM users WHERE email_address = :email LIMIT 1');
    $stmt->execute(['email' => $email]);
    if ($stmt->fetch()) {
        echo json_encode(['success' => false, 'message' => 'Email already registered', 'field' => 'email']);
        exit;
    }

    // Generate unique code
    $code = 'U' . str_pad((string)random_int(100, 99999), 5, '0', STR_PAD_LEFT);

    // Hash password
    $hashedPassword = password_hash($password, PASSWORD_DEFAULT);

    $stmt = $pdo->prepare('INSERT INTO users (code, username, password, first_name, last_name, email_address, status) VALUES (:code, :username, :password, :first_name, :last_name, :email, :status)');
    $stmt->execute([
        'code'       => $code,
        'username'   => $username,
        'password'   => $hashedPassword,
        'first_name' => $firstName,
        'last_name'  => $lastName,
        'email'      => $email,
        'status'     => 'active',
    ]);

    echo json_encode(['success' => true, 'message' => 'Account created successfully']);
    exit;

} catch (PDOException $e) {
    $logDir = __DIR__ . '/../logs';
    if (!is_dir($logDir)) { @mkdir($logDir, 0755, true); }
    @file_put_contents($logDir . '/db_errors.log', sprintf("[%s] register-api failed: %s\n", date('Y-m-d H:i:s'), $e->getMessage()), FILE_APPEND | LOCK_EX);
    echo json_encode(['success' => false, 'message' => 'Server error']);
    exit;
}
