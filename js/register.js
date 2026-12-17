document.getElementById('btnDaftar').onclick = function() {
  var nama = document.getElementById('nama').value.trim();
  var nomor = document.getElementById('nomor').value.trim();
  var pass = document.getElementById('pass').value.trim();
  var pesan = document.getElementById('pesan');

  if (nama === '') {
    pesan.innerText = 'Nama tidak boleh kosong';
    return;
  }
  if (nomor === '' || nomor.length < 10) {
    pesan.innerText = 'Nomor HP tidak valid, minimal 10 angka';
    return;
  }
  if (pass === '' || pass.length < 6) {
    pesan.innerText = 'Password minimal 6 huruf';
    return;
  }

  var user = { nama: nama, nomor: nomor, pass: pass };
  localStorage.setItem('dezapp_user', JSON.stringify(user));
  alert('Berhasil daftar, Halo ' + nama + '! Silakan masuk.');
  window.location.href = 'login.html';
};
