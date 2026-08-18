const { spawn } = require("child_process");
const os = require("os");
const path = require("path");
const { app } = require("electron");

function upscale(input, model, onProgress) {
  return new Promise((resolve, reject) => {
    // Development vs Packaged
    const basePath = app.isPackaged
      ? process.resourcesPath
      : path.join(__dirname, "..");

    const exe = path.join(basePath, "realesrgan", "realesrgan-ncnn-vulkan.exe");

    const output = path.join(os.tmpdir(), "playscale-upscaled.png");
    console.log("Executable:", exe);
    console.log("Output:", output);
    
    const child = spawn(exe, ["-i", input, "-o", output, "-n", model], {
      cwd: path.join(basePath, "realesrgan"),
    });

    function handleOutput(data) {
      const text = data.toString();

      console.log(text);

      const match = text.match(/(\d+(?:\.\d+)?)%/);

      if (match && onProgress) {
        onProgress(parseFloat(match[1]));
      }
    }

    child.stdout.on("data", handleOutput);
    child.stderr.on("data", handleOutput);

    child.on("error", reject);

    child.on("close", (code) => {
      if (code === 0) resolve(output);
      else reject(new Error(`Real-ESRGAN exited with code ${code}`));
    });
  });
}

module.exports = { upscale };
