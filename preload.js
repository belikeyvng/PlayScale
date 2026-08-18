const { contextBridge, ipcRenderer, webUtils } = require("electron");

contextBridge.exposeInMainWorld("electron", {
  selectImage() {
    return ipcRenderer.invoke("select-image");
  },

  upscale(input, model) { 
    return ipcRenderer.invoke("upscale-image", input, model);
  },

  saveImage(imagePath) {
    return ipcRenderer.invoke("save-image", imagePath);
  },
  getPathForFile(file) {
    return webUtils.getPathForFile(file);
},

  onProgress(callback) {
    ipcRenderer.removeAllListeners("upscale-progress");

    ipcRenderer.on("upscale-progress", (event, progress) => {
      callback(progress);
    });
  },
});
