(function () {
  if (window.matchMedia('(max-width:767px)').matches) {
    document.querySelectorAll('button.zoom').forEach(function (btn) {
      btn.replaceWith.apply(btn, Array.prototype.slice.call(btn.childNodes));
    });
    return;
  }
  var dlg = document.getElementById('lightbox');
  if (!dlg || typeof dlg.showModal !== 'function') return;
  var img = document.getElementById('lightbox-img');
  var title = document.getElementById('lightbox-title');
  var close = dlg.querySelector('.lightbox-close');
  var opener = null;

  document.querySelectorAll('button.zoom').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var src = btn.querySelector('img');
      img.src = src.currentSrc || src.src;
      title.textContent = src.alt;
      opener = btn;
      dlg.showModal();
      close.focus();
    });
  });

  close.addEventListener('click', function () { dlg.close(); });
  dlg.addEventListener('click', function (e) { if (e.target === dlg) dlg.close(); });
  dlg.addEventListener('keydown', function (e) {
    if (e.key === 'Tab') { e.preventDefault(); close.focus(); }
  });
  dlg.addEventListener('close', function () {
    img.removeAttribute('src');
    if (opener) opener.focus();
  });
})();
