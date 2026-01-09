<!DOCTYPE html>
<html lang="id">
<head>
    
<!DOCTYPE html>
<html lang="id">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Website Akses Perangkat</title>
    <link rel="stylesheet" href="style.css">
</head>
<body>
    <div class="container">
        <h1>Selamat Datang di Website Akses Perangkat</h1>
        <p>Pilih opsi di bawah:</p>
        <button onclick="window.location.href='admin-login.html'">Admin Login</button>
        <button onclick="window.location.href='user-login.html'">User (Login/Register)</button>
    </div>
</body>
</html>
    <script>
        document.getElementById('loginForm').addEventListener('submit', function(e) {
            e.preventDefault();
            const username = document.getElementById('username').value;
            const password = document.getElementById('password').value;
            // Sederhana: Username "admin", Password "admin123" (ubah sesuai kebutuhan)
            if (username === 'admin' && password === 'admin123') {
                localStorage.setItem('adminLoggedIn', 'true');
                window.location.href = 'admin.html';
            } else {
                document.getElementById('error').innerText = 'Username atau password salah!';
            }
        });
    </script>
</body>
</html>