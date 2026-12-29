const {contextBridge, ipcRenderer} = require('electron');
if (process.isMainFrame && location.protocol === 'ama:' && location.host === 'game' &&
    ['/', '/index.html'].includes(location.pathname)) {
  contextBridge.exposeInMainWorld('amaDesktop', {
    build: 'R4.7',
    revision: 2,
    language: lang => ipcRenderer.send('ama:language', lang),
    quit: () => ipcRenderer.send('ama:quit'),
  });
}
