// A native showModal() toggles inertness on every SVG counter and every
// descendant of the map, including off-screen units. These two frequently
// opened boards keep a local input shield and an explicit modal focus scope.
export function controlRoom(dialog) {
  const shield = document.createElement('div');
  shield.className = 'control-room-shield';
  shield.setAttribute('aria-hidden', 'true');
  shield.onpointerdown = event => event.preventDefault();
  dialog.setAttribute('aria-modal', 'true');
  dialog.after(shield);

  let listeners, opener;
  const controls = 'button,input,textarea,select,summary,a[href],[tabindex]';
  function edge(last) {
    const nodes = dialog.querySelectorAll(controls);
    for (let i = 0; i < nodes.length; i++) {
      const item = nodes[last ? nodes.length - 1 - i : i];
      if (item.tabIndex >= 0 && !item.matches(':disabled') && item.getClientRects().length)
        return item;
    }
    return dialog;
  }
  function key(event) {
    if (!dialog.open || event.isComposing || event.defaultPrevented) return;
    // A refreshed list can remove the focused control. Keep Escape and Tab
    // scoped even when focus has temporarily fallen back to the document.
    if (!dialog.contains(event.target) && event.target.closest('dialog:modal')) return;
    if (event.key === 'Escape') {
      event.preventDefault();
      event.stopPropagation();
      if (dialog.dispatchEvent(new Event('cancel', {cancelable:true}))) dialog.close();
    } else if (event.key === 'Tab' &&
        (!dialog.contains(event.target) || event.target === dialog || event.target === edge(!event.shiftKey))) {
      event.preventDefault();
      edge(event.shiftKey).focus();
    }
  }
  function focus(event) {
    if (!dialog.open || dialog.contains(event.target) || event.target.closest('dialog:modal')) return;
    edge(false).focus({preventScroll:true});
  }
  function release() {
    if (dialog.open) return;
    listeners?.abort();
    if (document.activeElement === document.body && opener?.isConnected)
      opener.focus({preventScroll:true});
    opener = null;
  }
  dialog.addEventListener('close', release);
  return {
    show() {
      if (dialog.open) return;
      listeners?.abort();
      listeners = new AbortController();
      opener = document.activeElement;
      const options = {capture:true, signal:listeners.signal};
      document.addEventListener('keydown', key, options);
      document.addEventListener('focusin', focus, options);
      dialog.show();
    },
    dispose() {
      listeners?.abort();
      dialog.removeEventListener('close', release);
      shield.remove();
    }
  };
}
