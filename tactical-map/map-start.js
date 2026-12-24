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
  // This entry also runs if a dependency of the locale module is missing.
  let lang = new URLSearchParams(location.search).get('lang') || window.amaLanguage;
  if (!lang && parent !== window) {
    try { lang = parent.document.getElementById('language')?.value; } catch { /* Sandbox */ }
  }
  try { lang ||= sessionStorage.getItem('ama.operation.language'); } catch { /* Sandbox */ }
  try { lang ||= localStorage.getItem('ama.menu.language'); } catch { /* Private mode */ }
  const label = (ja, en, zh) => lang === 'en' ? en : lang === 'zh' ? zh : ja;
  status.querySelector('span').textContent = label('読み込み中…', 'Loading…', '正在加载…');
  action.textContent = preview ? label('戻る', 'Back', '返回') : label('再読み込み', 'Reload', '重新加载');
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
    status.querySelector('span').textContent = window.amaTranslate?.(message) ?? message;
    if (!preview) {
      // A missing save cannot be fixed by retrying the same URL.
      const home = document.createElement('a');
      home.href = '../';
      home.textContent = label('メニューに戻る', 'Back to menu', '返回菜单');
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
    if (event.target instanceof HTMLScriptElement) fail(label('起動ファイルを読み込めませんでした。', 'Could not load startup files.', '无法加载启动文件。'));
    else if (event.target === window) fail(event.message || label('起動に失敗しました。', 'Startup failed.', '启动失败。'));
  }, options);
  window.addEventListener('unhandledrejection', event => {
    fail(event.reason?.message || label('起動に失敗しました。', 'Startup failed.', '启动失败。'));
  }, options);

  // Deferred scripts run after parser-inserted stylesheets have settled.
  // Don't reveal an unstyled map when a required sheet failed to load.
  // All map styles are local. Chromium may still supply a sheet object
  // after a failed request, but its rules will be inaccessible.
  const missing = [...document.querySelectorAll('link[rel="stylesheet"]')].find(link => {
    try { return !link.sheet?.cssRules.length; }
    catch { return true; }
  });
  if (missing) fail(label('表示設定を読み込めませんでした。', 'Could not load styles. ', '无法加载样式。') + new URL(missing.href).pathname.split('/').pop());
})();
