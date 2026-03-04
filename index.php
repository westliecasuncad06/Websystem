<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Group 2</title>
    <link rel="stylesheet" href="CSS/styles.css">
    <script src="https://cdnjs.cloudflare.com/ajax/libs/jquery/3.7.1/jquery.min.js" integrity="sha512-v2CJ7UaYy4JwqLDIrZUI/4hqeoQieOmAZNXBeQyjo21dadnwR+8ZaIJVT8EE2iyI61OV8e6M8PP2/4hpQINQ/g==" crossorigin="anonymous" referrerpolicy="no-referrer"></script>
</head>
<body>
    <div class="login-container">
        <div class="logo">
            <h2>GROUP 2 LOGIN</h2>
        </div>

        <div class="success-message" id="successMessage"></div>

        <form id="loginForm" novalidate>
            <div class="form-group">
                <input 
                    type="text" 
                    id="username" 
                    placeholder="username" 
                    required
                    autocomplete="username"
                >
                <div class="error-message" id="usernameError"></div>
            </div>

            <div class="form-group">
                <input 
                    type="password" 
                    id="password" 
                    placeholder="password" 
                    required
                    autocomplete="current-password"
                >
                <div class="error-message" id="passwordError"></div>
            </div>

            <button type="submit" class="login-btn">LOGIN</button>
        </form>

        <div class="register-link">
            <p>Not registered? <a href="#" id="createAccountLink">Create an account</a></p>
        </div>
    </div>

    <script src="JS/main.js"></script>
</body>
</html>
