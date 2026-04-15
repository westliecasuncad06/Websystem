$(function () {
    const $loginForm = $('#loginForm');
    const $username = $('#username');
    const $password = $('#password');
    const $usernameError = $('#usernameError');
    const $passwordError = $('#passwordError');
    const $alertMessage = $('#alertMessage');
    const $loginBtn = $('#loginBtn');

    // Toggle password visibility
    $('.toggle-password').on('click', function () {
        const $input = $(this).siblings('input');
        const $icon = $(this).find('i');
        if ($input.attr('type') === 'password') {
            $input.attr('type', 'text');
            $icon.removeClass('fa-eye').addClass('fa-eye-slash');
        } else {
            $input.attr('type', 'password');
            $icon.removeClass('fa-eye-slash').addClass('fa-eye');
        }
    });

    // Clear errors on input
    $username.on('input', function () {
        $usernameError.text('').removeClass('show');
        $(this).removeClass('error');
    });
    $password.on('input', function () {
        $passwordError.text('').removeClass('show');
        $(this).removeClass('error');
    });

    $loginForm.on('submit', function (e) {
        e.preventDefault();

        // Reset
        $usernameError.text('').removeClass('show');
        $passwordError.text('').removeClass('show');
        $alertMessage.removeClass('show alert-success alert-error alert-info');
        $username.removeClass('error');
        $password.removeClass('error');

        const username = $username.val().trim();
        const password = $password.val();

        // Validate
        if (username === '') {
            $usernameError.text('Username is required').addClass('show');
            $username.addClass('error');
            return;
        }
        if (username.length < 3) {
            $usernameError.text('Username must be at least 3 characters').addClass('show');
            $username.addClass('error');
            return;
        }
        if (password === '') {
            $passwordError.text('Password is required').addClass('show');
            $password.addClass('error');
            return;
        }
        if (password.length < 6) {
            $passwordError.text('Password must be at least 6 characters').addClass('show');
            $password.addClass('error');
            return;
        }

        // Disable button
        $loginBtn.prop('disabled', true);
        $loginBtn.find('.btn-text').hide();
        $loginBtn.find('.btn-loader').show();

        $.ajax({
            url: 'API/users-api.php',
            method: 'POST',
            dataType: 'json',
            data: { username: username, password: password },
            success: function (res) {
                if (res.success) {
                    $alertMessage.text('Login successful! Redirecting...').removeClass('alert-error').addClass('show alert-success');
                    setTimeout(function () {
                        window.location.href = 'dashboard.php';
                    }, 800);
                } else {
                    $alertMessage.text(res.message || 'Login failed').removeClass('alert-success').addClass('show alert-error');
                    if (res.field) {
                        $('#' + res.field).addClass('error');
                        $('#' + res.field + 'Error').text(res.message).addClass('show');
                    }
                    $loginBtn.prop('disabled', false);
                    $loginBtn.find('.btn-text').show();
                    $loginBtn.find('.btn-loader').hide();
                }
            },
            error: function () {
                $alertMessage.text('Server error. Please try again.').removeClass('alert-success').addClass('show alert-error');
                $loginBtn.prop('disabled', false);
                $loginBtn.find('.btn-text').show();
                $loginBtn.find('.btn-loader').hide();
            }
        });
    });
});
