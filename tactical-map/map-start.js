// Runs before the map entry module, even when a dependency of that module
// cannot be fetched. Only the mounted editor or command deck can signal ready.
(() => {
  const root = document.documentElement;
  const status = document.getElementById('mapStart');
  const action = status.querySelector('a');
  const loading = new AbortController();
  const options = {capture: true, signal: loading.signal};

  // A srcdoc frame has no reload URL. Return to its existing host instead.
  const preview = location.href === 'about:srcdoc';
  if (preview) action.textContent = '戻る';
  action.onclick = event => {
    event.preventDefault();
    if (window.amaExit) window.amaExit();
    else location.reload();
  };

  function fail(message) {
    if (loading.signal.aborted) return;
    loading.abort();
    status.classList.add('failed');
    status.setAttribute('role', 'alert');
    status.querySelector('span').textContent = message;
    if (!preview) {
      // A missing save cannot be fixed by retrying the same URL.
      const home = document.createElement('a');
      home.href = '../';
      home.textContent = 'メニューに戻る';
      home.onclick = event => {
        try {
          if (parent !== window && parent.amaReturnHome?.(window, 0)) event.preventDefault();
        } catch { /* Use the local link outside the AMA host. */ }
      };
      status.append(home);
    }
    // A failed import never reached receiveDeployment() to dismiss the globe.
    try {
      if (window.amaOrbitEvent) window.amaOrbitEvent('cancel');
      else if (parent !== window) parent.amaMapOrbit?.(window, 'cancel');
    } catch { /* Unrelated cross-origin embed. */ }
  }

  window.amaMapStart = {
    fail,
    get error() { return status.classList.contains('failed') ? status.querySelector('span').textContent : ''; },
    ready() {
      loading.abort();
      status.remove();
      root.classList.remove('preparing-map');
      delete window.amaMapStart;
    }
  };

  window.addEventListener('error', event => {
    if (event.target instanceof HTMLScriptElement) fail('起動ファイルを読み込めませんでした。');
    else if (event.target === window) fail(event.message || '起動に失敗しました。');
  }, options);
  window.addEventListener('unhandledrejection', event => {
    fail(event.reason?.message || '起動に失敗しました。');
  }, options);

  // Deferred scripts run after parser-inserted stylesheets have settled.
  // Don't reveal an unstyled map when a required sheet failed to load.
  // All map styles are local. Chromium may still supply a sheet object
  // after a failed request, but its rules will be inaccessible.
  const missing = [...document.querySelectorAll('link[rel="stylesheet"]')].find(link => {
    try { return !link.sheet?.cssRules.length; }
    catch { return true; }
  });
  if (missing) fail('表示設定を読み込めませんでした。' + new URL(missing.href).pathname.split('/').pop());
})();
