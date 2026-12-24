const { app, BrowserWindow, Menu, protocol, net, ipcMain } = require("electron");
const path = require("node:path");
const { pathToFileURL } = require("node:url");
const root = path.join(__dirname, "web");
const home = "ama://game/";
protocol.registerSchemesAsPrivileged([
  {
    scheme: "ama",
    privileges: {
      standard: true,
      secure: true,
      supportFetchAPI: true,
      corsEnabled: true,
      allowServiceWorkers: true,
    },
  },
]);
const local = (url) => {
  try {
    const parsed = new URL(url);
    return parsed.protocol === "ama:" && parsed.host === "game";
  } catch {
    return false;
  }
};
function openWindow(url = home) {
  const win = new BrowserWindow({
    width: 1440,
    height: 920,
    minWidth: 720,
    minHeight: 480,
    title: "AMA",
    webPreferences: {
      preload: path.join(__dirname, "preload.cjs"),
      sandbox: true,
      contextIsolation: true,
      nodeIntegration: false,
    },
  });
  win.webContents.on("will-navigate", (event, address) => {
    if (!local(address)) event.preventDefault();
  });
  win.webContents.setWindowOpenHandler(({ url }) => {
    if (local(url)) openWindow(url);
    return { action: "deny" };
  });
  win.loadURL(url);
  return win;
}
app.setName("AMA");
if (!app.commandLine.hasSwitch("user-data-dir"))
  app.setPath("userData", path.join(app.getPath("appData"), "AMA-Desktop"));
app.whenReady().then(() => {
  ipcMain.on("ama:language", ({sender, senderFrame}, lang) => {
    if (!senderFrame || senderFrame !== sender.mainFrame || !local(senderFrame.url)) return;
    if (!["/", "/index.html"].includes(new URL(senderFrame.url).pathname)) return;
    if (["en", "zh", "ja"].includes(lang)) installMenu(lang);
  });
  ipcMain.on("ama:quit", ({ sender, senderFrame }) => {
    if (!senderFrame || senderFrame !== sender.mainFrame || !local(senderFrame.url)) return;
    if (["/", "/index.html"].includes(new URL(senderFrame.url).pathname)) app.quit();
  });
  protocol.handle("ama", (request) => {
    if (!local(request.url) || request.method !== "GET")
      return new Response(null, { status: 404 });
    let name;
    try {
      name = decodeURIComponent(new URL(request.url).pathname);
    } catch {
      return new Response(null, { status: 400 });
    }
    if (name.endsWith("/")) name += "index.html";
    if (name.includes("\\") || name.includes(":") || name.includes("\0"))
      return new Response(null, { status: 400 });
    const file = path.resolve(root, "." + name);
    if (!file.startsWith(root + path.sep))
      return new Response(null, { status: 403 });
    return net.fetch(pathToFileURL(file).href);
  });
  installMenu("ja");
  openWindow();
});
function installMenu(lang) {
  const labels = {
    en: ["Operation Editor", "Terrain Editor", "Exit", "Edit", "View"],
    zh: ["作战编辑器", "地形编辑器", "退出", "编辑", "视图"],
    ja: ["作戦エディター", "地形エディター", "終了", "編集", "表示"],
  }[lang];
  Menu.setApplicationMenu(
    Menu.buildFromTemplate([
      {
        label: "AMA",
        submenu: [
          { label: labels[0], click: () => openWindow("ama://game/tactical-map/") },
          {
            label: labels[1],
            click: () => openWindow("ama://game/tactical-map/terrain-3d.html"),
          },
          { type: "separator" },
          { role: "quit", label: labels[2] },
        ],
      },
      { role: "editMenu", label: labels[3] },
      { role: "viewMenu", label: labels[4] },
    ]),
  );
}
app.on("window-all-closed", () => app.quit());
