const { upscale } = require("./services/upscaler");
const { app, BrowserWindow, ipcMain, dialog } = require("electron");
const path = require("path");
const fs = require("fs");

function createWindow() {
  const win = new BrowserWindow({
    width: 1200,
    height: 800,

    icon: path.join(__dirname, "assets", "icon.ico"),

    autoHideMenuBar: true,

    webPreferences: {
      preload: path.join(__dirname, "preload.js"),
    },
  });

  win.loadFile(path.join(__dirname, "renderer", "index.html"));

  win.maximize();
}
app.commandLine.appendSwitch("enable-gpu-rasterization");
app.commandLine.appendSwitch("enable-zero-copy");
app.commandLine.appendSwitch("ignore-gpu-blocklist");

app.whenReady().then(createWindow);

ipcMain.handle("select-image", async () => {
  const result = await dialog.showOpenDialog({
    properties: ["openFile"],

    filters: [
      {
        name: "Images",
        extensions: ["png", "jpg", "jpeg", "webp", "bmp"],
      },
    ],
  });

  if (result.canceled) return null;

  return result.filePaths[0];
});

ipcMain.handle("upscale-image", async (event, input, model) => {
  return await upscale(input, model, (progress) => {
    event.sender.send("upscale-progress", progress);
  });
});

/* ==========================
   SAVE IMAGE
========================== */

ipcMain.handle("save-image", async (event, imagePath) => {
  const result = await dialog.showSaveDialog({
    title: "Save Upscaled Image",

    defaultPath: path.basename(imagePath),

    filters: [
      {
        name: "PNG Image",
        extensions: ["png"],
      },
    ],
  });

  if (result.canceled || !result.filePath) {
    return false;
  }

  fs.copyFileSync(imagePath, result.filePath);

  return true;
});
