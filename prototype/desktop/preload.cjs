const {contextBridge, ipcRenderer} = require('electron');
if (process.isMainFrame && location.protocol === 'ama:' && location.host === 'game' &&
    ['/', '/index.html'].includes(location.pathname)) {
  contextBridge.exposeInMainWorld('amaDesktop', {
    quit: () => ipcRenderer.send('ama:quit'),
  });
}
