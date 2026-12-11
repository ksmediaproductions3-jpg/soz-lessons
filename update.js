(function () {
  var WEB_VERSION = '1.0';
  var native = !!(window.Capacitor && Capacitor.isNativePlatform && Capacitor.isNativePlatform());
  function getSkip() { try { return localStorage.getItem('soz-skip') || ''; } catch (e) { return ''; } }
  function setSkip(v) { try { localStorage.setItem('soz-skip', v); } catch (e) {} }
  function newer(a, b) {
    var x = String(a).split('.').map(Number), y = String(b).split('.').map(Number);
    for (var i = 0; i < 3; i++) {
      var p = x[i] || 0, q = y[i] || 0;
      if (p > q) return true;
      if (p < q) return false;
    }
    return false;
  }

  var css = document.createElement('style');
  css.textContent = '#upd{display:none;position:fixed;left:12px;right:12px;bottom:12px;z-index:50;background:#16283f;color:#fff;border-radius:14px;padding:14px;box-shadow:0 6px 24px rgba(0,0,0,.35);max-width:616px;margin:0 auto;font:15px/1.4 system-ui,sans-serif}#upd b{display:block;font-size:16px}#upd span{display:block;color:#cdd7e6;margin:4px 0 10px}#upd div{display:flex;gap:8px}#upd button{font:inherit;font-weight:600;border:0;border-radius:10px;padding:10px 14px;background:#c8901a;color:#fff}#upd button+button{background:transparent;border:1px solid #4a6288}';
  document.head.appendChild(css);

  var box = document.createElement('div');
  box.id = 'upd';
  box.setAttribute('role', 'alert');
  document.body.appendChild(box);

  function show(head, text, btn, href, key) {
    box.textContent = '';
    var h = document.createElement('b'); h.textContent = head;
    var t = document.createElement('span'); t.textContent = text;
    var row = document.createElement('div');
    var go = document.createElement('button'); go.textContent = btn;
    var no = document.createElement('button'); no.textContent = 'Later';
    go.onclick = function () { box.style.display = 'none'; if (href) { location.href = href; } else { location.reload(); } };
    no.onclick = function () { box.style.display = 'none'; setSkip(key); };
    row.appendChild(go); row.appendChild(no);
    box.appendChild(h); box.appendChild(t); box.appendChild(row);
    box.style.display = 'block';
  }

  function check() {
    fetch('version.json?t=' + Date.now(), { cache: 'no-store' })
      .then(function (r) { return r.json(); })
      .then(function (j) {
        if (native) {
          var m = /SoundsOfZionApp\/([\d.]+)/.exec(navigator.userAgent);
          var have = m ? m[1] : '1.0';
          if (j.apk && newer(j.apk, have) && getSkip() !== 'apk' + j.apk) {
            show('Update available', 'Version ' + j.apk + ' of Sounds of Zion is ready. ' + (j.notes || ''), 'Download update', j.apkUrl, 'apk' + j.apk);
            return;
          }
        }
        if (j.web && j.web !== WEB_VERSION && getSkip() !== 'web' + j.web) {
          show('New version ready', 'Sounds of Zion has been improved. Refresh to get the latest version.', 'Refresh', '', 'web' + j.web);
        }
      })
      .catch(function () {});
  }

  setTimeout(check, 3000);
  document.addEventListener('visibilitychange', function () { if (!document.hidden) check(); });
})();
