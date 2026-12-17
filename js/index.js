document.getElementById('btnMulai').onclick = function() {
  var login = localStorage.getItem('dezapp_login');
  if (login) {
    window.location.href = 'home.html';
  } else {
    window.location.href = 'login.html';
  }
};
