const {contextBridge, ipcRenderer} = require('electron');
if (process.isMainFrame && location.protocol === 'ama:' && location.host === 'game' &&
    ['/', '/index.html'].includes(location.pathname)) {
  contextBridge.exposeInMainWorld('amaDesktop', {
    build: 'R3.1',
    language: lang => ipcRenderer.send('ama:language', lang),
    quit: () => ipcRenderer.send('ama:quit'),
  });
}
