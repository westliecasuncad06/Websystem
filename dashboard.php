<?php
session_start();
if (!isset($_SESSION['user_id'])) {
    header('Location: index.php');
    exit;
}

$currentPage = isset($_GET['page']) ? $_GET['page'] : 'home';
$allowedPages = ['home', 'westlie', 'derick', 'mharc', 'cyra', 'eunice'];
if (!in_array($currentPage, $allowedPages)) {
    $currentPage = 'home';
}

$username = htmlspecialchars($_SESSION['username'] ?? '', ENT_QUOTES, 'UTF-8');
?>
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Dashboard — IT 306 Group 2</title>
    <link rel="stylesheet" href="CSS/styles.css">
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=Playfair+Display:wght@400;500;600;700&display=swap" rel="stylesheet">
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css">
    <script src="https://cdnjs.cloudflare.com/ajax/libs/jquery/3.7.1/jquery.min.js" integrity="sha512-v2CJ7UaYy4JwqLDIrZUI/4hqeoQieOmAZNXBeQyjo21dadnwR+8ZaIJVT8EE2iyI61OV8e6M8PP2/4hpQINQ/g==" crossorigin="anonymous" referrerpolicy="no-referrer"></script>
</head>
<body class="dashboard-page">
    <!-- Sidebar -->
    <aside class="sidebar" id="sidebar">
        <div class="sidebar-header">
            <div class="sidebar-logo">
                <i class="fas fa-code"></i>
                <span>IT 306</span>
            </div>
            <button class="sidebar-toggle" id="sidebarToggle">
                <i class="fas fa-bars"></i>
            </button>
        </div>

        <nav class="sidebar-nav">
            <div class="nav-section">
                <span class="nav-section-title">Main</span>
                <a href="dashboard.php" class="nav-link <?php echo $currentPage === 'home' ? 'active' : ''; ?>" data-page="home">
                    <i class="fas fa-home"></i>
                    <span>Dashboard</span>
                </a>
            </div>

            <div class="nav-section">
                <span class="nav-section-title">Team Members</span>
                <a href="dashboard.php?page=westlie" class="nav-link <?php echo $currentPage === 'westlie' ? 'active' : ''; ?>" data-page="westlie">
                    <i class="fas fa-user"></i>
                    <span>Westlie</span>
                </a>
                <a href="dashboard.php?page=derick" class="nav-link <?php echo $currentPage === 'derick' ? 'active' : ''; ?>" data-page="derick">
                    <i class="fas fa-user"></i>
                    <span>Derick</span>
                </a>
                <a href="dashboard.php?page=mharc" class="nav-link <?php echo $currentPage === 'mharc' ? 'active' : ''; ?>" data-page="mharc">
                    <i class="fas fa-user"></i>
                    <span>Mharc</span>
                </a>
                <a href="dashboard.php?page=cyra" class="nav-link <?php echo $currentPage === 'cyra' ? 'active' : ''; ?>" data-page="cyra">
                    <i class="fas fa-user"></i>
                    <span>Cyra</span>
                </a>
                <a href="dashboard.php?page=eunice" class="nav-link <?php echo $currentPage === 'eunice' ? 'active' : ''; ?>" data-page="eunice">
                    <i class="fas fa-user"></i>
                    <span>Eunice</span>
                </a>
            </div>
        </nav>

        <div class="sidebar-footer">
            <div class="user-info">
                <div class="user-avatar">
                    <i class="fas fa-user-circle"></i>
                </div>
                <div class="user-details">
                    <span class="user-name"><?php echo $username; ?></span>
                    <span class="user-role">Member</span>
                </div>
            </div>
            <a href="#" id="logoutBtn" class="nav-link logout-link">
                <i class="fas fa-sign-out-alt"></i>
                <span>Logout</span>
            </a>
        </div>
    </aside>

    <!-- Main Content -->
    <main class="main-content">
        <!-- Top Bar -->
        <header class="topbar">
            <button class="mobile-toggle" id="mobileToggle">
                <i class="fas fa-bars"></i>
            </button>
            <div class="topbar-title">
                <h2><?php echo $currentPage === 'home' ? 'Dashboard' : ucfirst($currentPage) . "'s Page"; ?></h2>
            </div>
            <div class="topbar-actions">
                <span class="greeting">Hello, <?php echo $username; ?>!</span>
            </div>
        </header>

        <!-- Page Content -->
        <div class="content-area">
            <?php include "pages/{$currentPage}.php"; ?>
        </div>
    </main>

    <!-- Mobile overlay -->
    <div class="sidebar-overlay" id="sidebarOverlay"></div>

    <script src="JS/dashboard.js"></script>
</body>
</html>
