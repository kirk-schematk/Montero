/* Offline support for the hosted site. Registers the service worker (sw.js) and reports what it is doing.
   States: unsupported, saving, ready, updated (a newer copy is saved; reload to use it), failed. */
(function () {
  const O = window.MMOffline = { state: 'unsupported', version: null };
  const say = (msg) => { if (window.MM && window.MM.toast) window.MM.toast(msg); };
  const set = (state) => { O.state = state; document.dispatchEvent(new CustomEvent('mm:offline')); };
  if (!('serviceWorker' in navigator) || !window.isSecureContext) return;

  const sw = navigator.serviceWorker;
  const hadCopy = !!sw.controller;
  O.state = hadCopy ? 'ready' : 'saving';
  const askVersion = () => { if (sw.controller) sw.controller.postMessage('version'); };

  sw.addEventListener('message', (e) => {
    if (e.data && e.data.type === 'version') { O.version = e.data.version; document.dispatchEvent(new CustomEvent('mm:offline')); }
  });
  sw.addEventListener('controllerchange', () => {
    askVersion();
    if (hadCopy) { set('updated'); say('A newer version of the manual is saved. Reload to use it.'); }
    else {
      set('ready'); say('Saved to this device. The manual now works offline.');
      if (navigator.storage && navigator.storage.persist) navigator.storage.persist().catch(() => {});
    }
  });

  const watch = (worker) => {
    if (!worker) return;
    worker.addEventListener('statechange', () => {
      if (worker.state === 'redundant' && !sw.controller) set('failed');
    });
  };

  window.addEventListener('load', () => {
    sw.register('sw.js').then((reg) => {
      watch(reg.installing);
      reg.addEventListener('updatefound', () => watch(reg.installing));
      askVersion();
    }).catch(() => { if (!sw.controller) set('failed'); });
  });
})();
