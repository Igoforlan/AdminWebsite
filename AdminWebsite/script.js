// Fungsi untuk akses kamera
document.getElementById('cameraBtn').addEventListener('click', async () => {
    try {
        const stream = await navigator.mediaDevices.getUserMedia({ video: true });
        const video = document.getElementById('video');
        video.srcObject = stream;
        document.getElementById('cameraContainer').style.display = 'block';
        alert('Kamera diakses! (Sebagai admin, Anda dapat melihat stream ini.)');
    } catch (error) {
        alert('Izin kamera ditolak atau error: ' + error.message);
    }
});

// Fungsi untuk akses mikrofon
document.getElementById('micBtn').addEventListener('click', async () => {
    try {
        const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
        const audio = document.getElementById('audio');
        audio.srcObject = stream;
        document.getElementById('micContainer').style.display = 'block';
        alert('Mikrofon diakses! (Sebagai admin, Anda dapat mendengarkan audio ini.)');
    } catch (error) {
        alert('Izin mikrofon ditolak atau error: ' + error.message);
    }
});

// Fungsi untuk akses lokasi
document.getElementById('locationBtn').addEventListener('click', () => {
    if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(
            (position) => {
                const lat = position.coords.latitude;
                const lon = position.coords.longitude;
                document.getElementById('location').innerText = `Latitude: ${lat}, Longitude: ${lon}`;
                document.getElementById('locationContainer').style.display = 'block';
                alert('Lokasi diakses! (Sebagai admin, Anda dapat melihat koordinat ini.)');
                // Opsional: Kirim ke server jika diperlukan
            },
            (error) => {
                alert('Izin lokasi ditolak atau error: ' + error.message);
            }
        );
    } else {
        alert('Geolokasi tidak didukung oleh browser ini.');
    }
});