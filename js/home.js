var data = localStorage.getItem('dezapp_user');
if (!data) {
  window.location.href = 'login.html';
} else {
  var user = JSON.parse(data);
  document.getElementById('namaUser').innerText = 'DezApp - ' + user.nama;
}

document.getElementById('titikTiga').onclick = function() {
  var pilih = prompt('MENU - ketik angka:\n1 = Pengaturan\n2 = Profil\n3 = Keluar');
  if (pilih === '1') {
    alert('Pengaturan: Notifikasi ON, Tema Pink, Bahasa Indonesia');
  } else if (pilih === '2') {
    var u = JSON.parse(localStorage.getItem('dezapp_user'));
    alert('Profil:\nNama: ' + u.nama + '\nNomor: ' + u.nomor);
  } else if (pilih === '3') {
    if (confirm('Keluar dari DezApp?')) {
      window.location.href = 'login.html';
    }
  }
};

var tabs = document.querySelectorAll('.tabItem');
tabs.forEach(function(t) {
  t.onclick = function() {
    alert('Tab: ' + t.innerText + ' - filter jalan');
  };
});

var navs = document.querySelectorAll('.navItem');
navs.forEach(function(n) {
  n.onclick = function() {
    if (n.innerText === 'Chat') {
      alert('Kamu sudah di halaman Chat');
    } else if (n.innerText === 'Pembaruan') {
      alert('Pembaruan: Belum ada status, nanti ada di sini');
    } else if (n.innerText === 'Komunitas') {
      alert('Komunitas: Belum ada grup, nanti ada di sini');
    } else if (n.innerText === 'Panggilan') {
      alert('Panggilan: Belum ada riwayat panggilan');
    }
  };
});

document.getElementById('btnChatBaru').onclick = function() {
  window.location.href = 'contacts.html';
};
