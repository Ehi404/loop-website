/* Loopy website: download buttons, "coming soon" dialog, menu. Links come from /downloads.js. */
(function () {
  const D = window.LOOPY_DOWNLOADS || {};
  const L = window.LOOPY_LINKS || {};
  const NAMES = { loopy: 'Loopy', voice: 'Loopy Voice' };
  const OS = { windows: 'Windows', mac: 'macOS' };

  // ---- "Coming soon" dialog
  const dlg = document.createElement('div');
  dlg.className = 'modal';
  dlg.hidden = true;
  dlg.innerHTML = `
    <div class="modal-card" role="dialog" aria-modal="true" aria-labelledby="soon-title">
      <button class="modal-x" type="button" aria-label="Close">×</button>
      <div class="soon-badge">Coming soon</div>
      <h3 id="soon-title"></h3>
      <p id="soon-text"></p>
      <div class="modal-actions">
        <a class="btn" id="soon-tg" target="_blank" rel="noopener">Get notified on Telegram</a>
        <a class="btn ghost" id="soon-other"></a>
      </div>
    </div>`;
  document.body.appendChild(dlg);
  const close = () => { dlg.hidden = true; };
  dlg.addEventListener('click', (e) => { if (e.target === dlg || e.target.classList.contains('modal-x')) close(); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') close(); });

  function comingSoon(product, os) {
    const other = os === 'mac' ? 'windows' : 'mac';
    dlg.querySelector('#soon-title').textContent = `${NAMES[product]} for ${OS[os]}`;
    dlg.querySelector('#soon-text').textContent =
      `${NAMES[product]} for ${OS[os]} is on the way. Message us on Telegram and we will tell you the moment it is ready.`;
    dlg.querySelector('#soon-tg').href = L.telegram || '#';
    const o = dlg.querySelector('#soon-other');
    const url = (D[product] || {})[other];
    o.hidden = !url;
    if (url) { o.href = url; o.textContent = `Download for ${OS[other]}`; }
    dlg.hidden = false;
    dlg.querySelector('.modal-x').focus();
  }

  // ---- Download buttons: <a data-dl="voice" data-os="mac">
  document.querySelectorAll('[data-dl]').forEach((a) => {
    const product = a.dataset.dl;
    const os = a.dataset.os;
    const url = (D[product] || {})[os];
    if (url) {
      a.href = url;
      a.removeAttribute('aria-disabled');
    } else {
      a.href = '#';
      a.classList.add('soon');
      a.addEventListener('click', (e) => { e.preventDefault(); comingSoon(product, os); });
      const tag = a.querySelector('.os-sub');
      if (tag) tag.textContent = 'Coming soon';
    }
  });

  // Version labels: <span data-version="voice">
  document.querySelectorAll('[data-version]').forEach((s) => {
    const v = (D[s.dataset.version] || {}).version;
    if (v) s.textContent = `Version ${v}`;
  });

  // Shared links: <a data-link="telegram">
  document.querySelectorAll('[data-link]').forEach((a) => {
    const url = L[a.dataset.link];
    if (url) { a.href = url; a.target = '_blank'; a.rel = 'noopener'; }
  });

  // Point out the visitor's own system
  const isMac = /Mac/i.test(navigator.platform || navigator.userAgent) && !/iPhone|iPad/i.test(navigator.userAgent);
  const mine = isMac ? 'mac' : /Win/i.test(navigator.platform || navigator.userAgent) ? 'windows' : '';
  if (mine) document.querySelectorAll(`[data-os="${mine}"]`).forEach((a) => a.classList.add('yours'));

  // Mobile menu
  const tog = document.querySelector('.nav-toggle');
  if (tog) tog.addEventListener('click', () => {
    const open = document.body.classList.toggle('menu-open');
    tog.setAttribute('aria-expanded', String(open));
  });

  // FAQ: one open at a time is not needed; <details> handles it. Year in footer:
  document.querySelectorAll('[data-year]').forEach((s) => { s.textContent = new Date().getFullYear(); });
})();
