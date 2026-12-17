var aktifData = localStorage.getItem('dezapp_chat_aktif');
var kontak = aktifData ? JSON.parse(aktifData) : { nama: 'Kontak' };
document.getElementById('namaCall').innerText = kontak.nama;

var tipe = localStorage.getItem('dezapp_call_tipe') || 'suara';
var statusEl = document.getElementById('statusCall');
var videoEl = document.getElementById('videoCall');
var avatarEl = document.getElementById('avatar');
var stream = null;
var isMute = false;
var isVideoOff = false;

if (tipe === 'video') {
  statusEl.innerText = 'Panggilan Video...';
} else {
  statusEl.innerText = 'Panggilan Suara...';
}

navigator.mediaDevices.getUserMedia({ video: tipe === 'video', audio: true }).then(function(s) {
  stream = s;
  statusEl.innerText = 'Tersambung - ' + (tipe === 'video' ? 'Video' : 'Suara');
  if (tipe === 'video') {
    videoEl.style.display = 'block';
    avatarEl.style.display = 'none';
    videoEl.srcObject = s;
  }
}).catch(function() {
  statusEl.innerText = 'Izin kamera / mic ditolak. Cek izin di browser.';
});

document.getElementById('btnMute').onclick = function() {
  if (!stream) return;
  isMute = !isMute;
  stream.getAudioTracks().forEach(function(t) { t.enabled = !isMute; });
  this.style.background = isMute ? '#e91e63' : '';
  this.style.color = isMute ? '#fff' : '';
};

document.getElementById('btnVideoToggle').onclick = function() {
  if (tipe !== 'video' || !stream) {
    alert('Ini panggilan suara, video tidak aktif');
    return;
  }
  isVideoOff = !isVideoOff;
  stream.getVideoTracks().forEach(function(t) { t.enabled = !isVideoOff; });
  videoEl.style.display = isVideoOff ? 'none' : 'block';
  avatarEl.style.display = isVideoOff ? 'block' : 'none';
};

document.getElementById('btnSpeaker').onclick = function() {
  alert('Speaker aktif');
};

document.getElementById('btnAkhiri').onclick = function() {
  if (stream) {
    stream.getTracks().forEach(function(t) { t.stop(); });
  }
  window.location.href = 'chat.html';
};
