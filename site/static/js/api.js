/* Edge API client: talks to the Rust Cloudflare Worker (/api/* backed by KV).
   Static hosting still works with zero backend: failures degrade gracefully. */
(function () {
  'use strict';

  const base = (window.__SITE__ && window.__SITE__.api_base) || '/api';
  const visitEl = document.getElementById('visitCount');
  const listEl = document.getElementById('guestList');
  const form = document.getElementById('guestForm');
  const statusEl = document.getElementById('guestStatus');
  let online = true;

  async function request(path, options) {
    const res = await fetch(base + path, Object.assign({
      headers: { 'Accept': 'application/json' },
      credentials: 'omit'
    }, options || {}));
    if (!res.ok) throw new Error('HTTP ' + res.status);
    return res.json();
  }

  function offline() {
    if (!online) return;
    online = false;
    if (visitEl) visitEl.textContent = '—';
    if (statusEl) statusEl.textContent = 'edge api offline';
    if (listEl) {
      const li = document.createElement('li');
      li.className = 'edge-offline';
      li.textContent = 'Guestbook is served by the edge API when deployed to Cloudflare.';
      listEl.appendChild(li);
    }
  }

  function entry(node) {
    const li = document.createElement('li');
    const name = document.createElement('span');
    name.className = 'g-name';
    name.textContent = node.name;
    const msg = document.createElement('span');
    msg.className = 'g-msg';
    msg.textContent = node.message;
    const time = document.createElement('span');
    time.className = 'g-time';
    time.textContent = node.created_at || '';
    li.append(name, msg, time);
    return li;
  }

  async function loadVisits() {
    if (!visitEl) return;
    const data = await request('/visits');
    visitEl.textContent = String(data.visits);
  }

  async function loadGuestbook() {
    if (!listEl) return;
    const data = await request('/guestbook');
    listEl.textContent = '';
    (data.entries || []).slice().reverse().forEach(function (item) {
      listEl.appendChild(entry(item));
    });
  }

  if (form) {
    form.addEventListener('submit', async function (e) {
      e.preventDefault();
      if (!online || !statusEl) return;
      const name = form.elements.name.value.trim();
      const message = form.elements.message.value.trim();
      if (!name || !message) {
        statusEl.textContent = 'name and message required';
        return;
      }
      statusEl.textContent = 'signing…';
      try {
        await request('/guestbook', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
          body: JSON.stringify({ name: name, message: message })
        });
        form.elements.message.value = '';
        statusEl.textContent = 'signed ✓';
        await loadGuestbook();
      } catch (err) {
        statusEl.textContent = err.message === 'HTTP 429'
          ? 'slow down a bit'
          : 'could not sign';
      }
    });
  }

  Promise.all([loadVisits(), loadGuestbook()]).catch(offline);
})();
