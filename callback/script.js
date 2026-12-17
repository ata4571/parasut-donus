// Paraşüt girişinden sonra tarayıcı buraya döner.
// İzin kodu adresin "#" sonrasındadır; bu kısım hiçbir zaman GitHub'a gönderilmez.
// Sayfa kodu yalnız bu bilgisayardaki programa (127.0.0.1:8765) aktarır; başka hiçbir yere göndermez.
(function () {
  var raw = location.hash.replace(/^#/, '');
  // Kod adres çubuğunda ve geçmişte kalmasın
  try { history.replaceState(null, '', location.pathname); } catch (e) {}
  var p = new URLSearchParams(raw);
  var msg = document.getElementById('msg');
  var ok = /^[A-Za-z0-9._~-]{10,2000}$/;
  var out = new URLSearchParams();
  if (p.get('error')) {
    out.set('error', String(p.get('error')).slice(0, 100));
  } else if (ok.test(p.get('code') || '') && ok.test(p.get('state') || '')) {
    out.set('code', p.get('code'));
    out.set('state', p.get('state'));
  } else {
    msg.textContent = 'Bu sayfa yalnız Paraşüt bağlantısı sırasında kullanılır. Programdan "Paraşüt\'e bağlan" ile yeniden deneyin.';
    return;
  }
  msg.textContent = 'Paraşüt izni alındı, programa aktarılıyor…';
  location.replace('http://127.0.0.1:8765/callback?' + out.toString());
})();
