document.getElementById('btnMasuk').onclick = function() {
  var nomor = document.getElementById('nomor').value.trim();
  var pass = document.getElementById('pass').value.trim();
  var pesan = document.getElementById('pesan');

  var data = localStorage.getItem('dezapp_user');
  if (!data) {
    pesan.innerText = 'Belum ada akun, daftar dulu';
    return;
  }

  var user = JSON.parse(data);

  if (nomor !== user.nomor) {
    pesan.innerText = 'Nomor HP tidak ditemukan';
    return;
  }
  if (pass !== user.pass) {
    pesan.innerText = 'Password salah';
    return;
  }

  alert('Selamat datang ' + user.nama + '!');
  window.location.href = 'home.html';
};
