/*
  Converted to jQuery:
  - document.getElementById('id')         -> $('#id')
  - element.addEventListener('event', fn) -> $(selector).on('event', fn)
  - el.textContent                        -> $(el).text()
  - el.classList.add/remove               -> $(el).addClass()/removeClass()
  - input.value                           -> $(input).val()

  Inline comments below show specific vanilla -> jQuery conversions.
*/

$(function() {
    // Selections (Vanilla: document.getElementById('loginForm') -> jQuery: $('#loginForm'))
    const $loginForm = $('#loginForm');
    const $username = $('#username');
    const $password = $('#password');
    const $usernameError = $('#usernameError');
    const $passwordError = $('#passwordError');
    const $successMessage = $('#successMessage');
    const $createAccountLink = $('#createAccountLink');

    // Clear error messages when user starts typing
    // Vanilla: usernameInput.addEventListener('input', ...) -> jQuery: $username.on('input', ...)
    $username.on('input', function() {
        $usernameError.text('');
        $usernameError.removeClass('show');
        $(this).removeClass('error');
    });

    $password.on('input', function() {
        $passwordError.text('');
        $passwordError.removeClass('show');
        $(this).removeClass('error');
    });

    // Form validation and submission
    // Vanilla: loginForm.addEventListener('submit', ...) -> jQuery: $loginForm.on('submit', ...)
    $loginForm.on('submit', function(e) {
        e.preventDefault();

        // Reset error messages
        $usernameError.text('');
        $usernameError.removeClass('show');
        $passwordError.text('');
        $passwordError.removeClass('show');
        $successMessage.removeClass('show');
        $username.removeClass('error');
        $password.removeClass('error');

        // Validate username
        const username = $username.val().trim();
        if (username === '') {
            $usernameError.text('Username is required');
            $usernameError.addClass('show');
            $username.addClass('error');
            return;
        }

        if (username.length < 3) {
            $usernameError.text('Username must be at least 3 characters');
            $usernameError.addClass('show');
            $username.addClass('error');
            return;
        }

        // Validate password
        const password = $password.val();
        if (password === '') {
            $passwordError.text('Password is required');
            $passwordError.addClass('show');
            $password.addClass('error');
            return;
        }

        if (password.length < 6) {
            $passwordError.text('Password must be at least 6 characters');
            $passwordError.addClass('show');
            $password.addClass('error');
            return;
        }

        // Send credentials to the backend via AJAX
        $.ajax({
            url: 'API/users-api.php',
            method: 'POST',
            dataType: 'json',
            data: {
                username: username,
                password: password
            },
            beforeSend: function() {
                $successMessage.text('Signing in...');
                $successMessage.addClass('show');
            },
            success: function(res) {
                console.log("Success!", res);
            },
            error: function(error) {
                console.log("Failed!", error);
                $successMessage.removeClass('show');
                $passwordError.text('Server error. Please try again later.').addClass('show');
            }
        });
    });

    // Handle "Create an account" link
    // Vanilla: createAccountLink.addEventListener('click', ...) -> jQuery: $createAccountLink.on('click', ...)
    $createAccountLink.on('click', function(e) {
        e.preventDefault();
        alert('Redirecting to account creation page...');
        // You can redirect to a registration page
        // window.location.href = 'register.php';
    });
});
