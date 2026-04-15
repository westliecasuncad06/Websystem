$(function () {
    const $sidebar = $('#sidebar');
    const $mobileToggle = $('#mobileToggle');
    const $overlay = $('#sidebarOverlay');

    // Mobile sidebar toggle
    $mobileToggle.on('click', function () {
        $sidebar.toggleClass('open');
        $overlay.toggleClass('show');
    });

    $overlay.on('click', function () {
        $sidebar.removeClass('open');
        $overlay.removeClass('show');
    });

    // Logout
    $('#logoutBtn').on('click', function (e) {
        e.preventDefault();
        $.ajax({
            url: 'API/logout-api.php',
            method: 'POST',
            dataType: 'json',
            success: function () {
                window.location.href = 'index.php';
            },
            error: function () {
                window.location.href = 'index.php';
            }
        });
    });
});
