const dropZone = document.getElementById("dropZone");
const completeSound = new Audio("../assets/sounds/task_completed.mp3");
const clickSound = new Audio("../assets/sounds/click.mp3");
const keyclick = new Audio("../assets/sounds/keyclick.mp3");

completeSound.volume = 0.5;
clickSound.volume = 0.5;
keyclick.volume = 0.5;

const dropTitle = document.getElementById("dropTitle");
const dropSubtitle = document.getElementById("dropSubtitle");

const themeToggle = document.getElementById("themeToggle");
const themeName = document.getElementById("themeName");
const themeIcon = document.getElementById("themeIcon");

let selectedImage = "";
let outputImage = "";

const toast = document.getElementById("toast");
const toastTitle = document.getElementById("toastTitle");
const toastMessage = document.getElementById("toastMessage");

const browseBtn = document.getElementById("browseBtn");
const upscaleBtn = document.getElementById("upscaleBtn");
const modelSelect = document.getElementById("model");
const saveBtn = document.getElementById("saveBtn");

const originalPreview = document.getElementById("originalPreview");
const outputPreview = document.getElementById("outputPreview");

const originalPlaceholder = document.getElementById("originalPlaceholder");
const outputPlaceholder = document.getElementById("outputPlaceholder");

const progressFill = document.getElementById("progressFill");
const progressText = document.getElementById("progressText");

const themes = [
    { name:"Cyber", icon:"🌙", id:"cyberTheme" },
    { name:"Liquid Glass", icon:"💧", id:"glassTheme" },
    { name:"Neon Arcade", icon:"👾", id:"neonTheme" },
    { name:"Aura", icon:"🔥", id:"auraTheme" },
    { name:"Aquatic", icon:"🐬", id:"aquaTheme" },
    { name:"Reaktor", icon:"☢️", id:"reaktorTheme" },
    { name:"Frosty", icon:"❄️", id:"frostTheme" },
    { name:"Forest", icon:"🌲", id:"forestTheme" },
    { name:"Paper", icon:"📄", id:"paperTheme" },
    { name:"Terminal", icon:"💻", id:"terminalTheme" },
    { name:"Nothing", icon:"🤖", id:"nothingTheme" }
];

let currentTheme = 0;

themeToggle.addEventListener("click", () => {

    document.documentElement.classList.add("theme-changing");

    setTimeout(() => {

        currentTheme = (currentTheme + 1) % themes.length;

        document
            .querySelectorAll('link[id$="Theme"]')
            .forEach(link => {

                link.disabled = true;

            });

        document
            .getElementById(themes[currentTheme].id)
            .disabled = false;

        themeName.textContent = themes[currentTheme].name;
        themeIcon.textContent = themes[currentTheme].icon;

        requestAnimationFrame(() => {

            document.documentElement.classList.remove("theme-changing");

        });

    }, 180);

});

window.electron.onProgress((progress) => {
  progressFill.style.width = progress + "%";

  progressText.textContent = `Upscaling... ${progress.toFixed(1)}%`;
});

// Browse Image
browseBtn.addEventListener("click", async () => {
  const image = await window.electron.selectImage();

  if (!image) return;

  selectedImage = image;

  saveBtn.disabled = true;

  // Show original preview
  originalPreview.src = image;
  originalPreview.style.display = "block";

  originalPlaceholder.style.display = "none";

  // Reset output preview
  outputPreview.style.display = "none";
  outputPlaceholder.style.display = "flex";

  progressFill.style.width = "0%";
  progressText.textContent = "Ready to Upscale";

  browseBtn.textContent = "Change Image";
});

// Upscale
upscaleBtn.addEventListener("click", async () => {
  if (!selectedImage) {
    alert("Please select an image first.");

    return;
  }

  const model = modelSelect.value;

  upscaleBtn.disabled = true;

  upscaleBtn.textContent = "Upscaling...";

  progressText.textContent = "Running Real-ESRGAN...";

  // Temporary fake animation
  progressFill.style.width = "25%";

  try {
    const output = await window.electron.upscale(selectedImage, model);

    outputImage = output;

    //progressFill.style.width = "100%";
    progressFill.style.width = "100%";

    progressText.textContent = "Complete";
    progressText.textContent = "Complete";

    completeSound.currentTime = 0;
    completeSound.play();

    showToast("Upscaling Complete", "Your image is ready.");
    new Notification("Playscale", {
      body: "Upscaling Complete!",
    });

    outputPreview.src = output + "?" + Date.now();

    outputPreview.style.display = "block";
    saveBtn.disabled = false;

    outputPlaceholder.style.display = "none";
  } catch (err) {
    progressText.textContent = "Upscaling Failed";

    console.error(err);

    alert(err);
  }

  upscaleBtn.disabled = false;

  upscaleBtn.textContent = "Upscale";
});

saveBtn.addEventListener("click", async () => {
  try {
    const success = await window.electron.saveImage(outputImage);

    if (success) {
      progressText.textContent = "✔ Image Saved";

      showToast("Image Saved", "Your upscaled image was saved successfully.");
    }
  } catch (err) {
    console.error(err);

    showToast("Save Failed", "Unable to save the image.");
  }
});

["dragenter", "dragover"].forEach((eventName) => {
  dropZone.addEventListener(eventName, (e) => {
    e.preventDefault();
    e.stopPropagation();

    dropZone.classList.add("dragging");

    dropTitle.textContent = "Release to Upload";
    dropSubtitle.textContent = "Drop image anywhere inside";
  });
});

["dragleave", "drop"].forEach((eventName) => {
  dropZone.addEventListener(eventName, (e) => {
    e.preventDefault();
    e.stopPropagation();

    dropZone.classList.remove("dragging");

    dropTitle.textContent = "Drag & Drop Image";
    dropSubtitle.textContent = "or browse from your computer";
  });
});

dropZone.addEventListener("drop", (e) => {
  console.log(e.dataTransfer.files);

  const file = e.dataTransfer.files[0];

  console.log(file);

  console.log(file?.path);

  if (!file) return;

  if (!file.type.startsWith("image/")) {
    alert("Not an image");

    return;
  }

  selectedImage = window.electron.getPathForFile(file);

  originalPreview.src = URL.createObjectURL(file);

  originalPreview.style.display = "block";

  originalPreview.animate(
    [
      {
        transform: "scale(.94)",
        opacity: 0.6,
      },
      {
        transform: "scale(1.03)",
        opacity: 1,
      },
      {
        transform: "scale(1)",
      },
    ],

    {
      duration: 300,
      easing: "ease-out",
    },
  );

  originalPlaceholder.style.display = "none";
});

function showToast(title, message) {
  const toast = document.createElement("div");

  toast.className = "toast";

  toast.innerHTML = `
        <strong>${title}</strong>
        <div>${message}</div>
    `;

  document.body.appendChild(toast);

  requestAnimationFrame(() => {
    toast.classList.add("show");
  });

  setTimeout(() => {
    toast.classList.remove("show");

    setTimeout(() => toast.remove(), 300);
  }, 2500);
}

document.querySelectorAll("button").forEach((button) => {
  button.addEventListener("click", () => {  
    clickSound.currentTime = 0;
    clickSound.play();
  });
});

document.addEventListener("keydown", (e) => {

    keyclick.currentTime = 0;
    keyclick.play();
});
