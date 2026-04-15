$(function () {
    const $form = $('#registerForm');
    const $alertMessage = $('#alertMessage');
    const $registerBtn = $('#registerBtn');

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
    $form.find('input').on('input', function () {
        $(this).removeClass('error');
        $(this).closest('.form-group').find('.error-message').text('').removeClass('show');
    });

    function showFieldError(fieldId, message) {
        $('#' + fieldId).addClass('error');
        $('#' + fieldId + 'Error').text(message).addClass('show');
    }

    $form.on('submit', function (e) {
        e.preventDefault();

        // Reset
        $form.find('input').removeClass('error');
        $form.find('.error-message').text('').removeClass('show');
        $alertMessage.removeClass('show alert-success alert-error');

        const firstName = $('#firstName').val().trim();
        const lastName = $('#lastName').val().trim();
        const email = $('#email').val().trim();
        const username = $('#regUsername').val().trim();
        const password = $('#regPassword').val();
        const confirmPassword = $('#confirmPassword').val();

        // Validate
        if (firstName === '') { showFieldError('firstName', 'First name is required'); return; }
        if (lastName === '') { showFieldError('lastName', 'Last name is required'); return; }
        if (email === '' || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { showFieldError('email', 'Valid email is required'); return; }
        if (username.length < 3) { showFieldError('regUsername', 'Username must be at least 3 characters'); return; }
        if (password.length < 6) { showFieldError('regPassword', 'Password must be at least 6 characters'); return; }
        if (password !== confirmPassword) { showFieldError('confirmPassword', 'Passwords do not match'); return; }

        $registerBtn.prop('disabled', true);
        $registerBtn.find('.btn-text').hide();
        $registerBtn.find('.btn-loader').show();

        $.ajax({
            url: 'API/register-api.php',
            method: 'POST',
            dataType: 'json',
            data: {
                first_name: firstName,
                last_name: lastName,
                email: email,
                username: username,
                password: password
            },
            success: function (res) {
                if (res.success) {
                    $alertMessage.text('Account created! Redirecting to login...').removeClass('alert-error').addClass('show alert-success');
                    setTimeout(function () {
                        window.location.href = 'index.php';
                    }, 1500);
                } else {
                    $alertMessage.text(res.message || 'Registration failed').removeClass('alert-success').addClass('show alert-error');
                    if (res.field) {
                        showFieldError(res.field, res.message);
                    }
                    $registerBtn.prop('disabled', false);
                    $registerBtn.find('.btn-text').show();
                    $registerBtn.find('.btn-loader').hide();
                }
            },
            error: function () {
                $alertMessage.text('Server error. Please try again.').removeClass('alert-success').addClass('show alert-error');
                $registerBtn.prop('disabled', false);
                $registerBtn.find('.btn-text').show();
                $registerBtn.find('.btn-loader').hide();
            }
        });
    });
});
