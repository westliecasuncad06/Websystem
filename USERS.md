# Users — IT 306 Group 2

## Pre-registered Team Accounts

All team members below come pre-loaded in the database via `SQL/create_users_table.sql`.  
Default password for all accounts: `123456789`

| Code | Username | First Name | Last Name | Email | Mobile | Status |
|------|----------|------------|-----------|-------|--------|--------|
| U001 | Westlie | Westlie | Casuncad | west@gmail.com | 09171234567 | Active |
| U002 | Mharc | Mharc | Cardenas | mharc@gmail.com | 09179876543 | Active |
| U003 | Derick | Derick | Boado | derick@gmail.com | 09170001111 | Active |
| U004 | Cyra | Cyra | — | cyra@gmail.com | 09172223333 | Active |
| U005 | Eunice | Eunice | — | eunice@gmail.com | 09174445555 | Active |

## Registration

New users can self-register via the **Register** page (`register.php`).  
Registered users receive an auto-generated code (`U` + random 5 digits) and their password is stored as a bcrypt hash.

## Authentication Flow

1. User submits credentials on the **Login** page (`index.php`).
2. `API/users-api.php` verifies credentials (supports both hashed and legacy plaintext passwords).
3. On success, a PHP session is created (`user_id`, `username`).
4. User is redirected to `dashboard.php`.
5. Logout destroys the session via `API/logout-api.php`.

## Notes

- Passwords stored as plaintext in the seed SQL are automatically re-hashed upon first successful login.
- The system uses PHP sessions for authentication state.
- All API endpoints return JSON responses.
