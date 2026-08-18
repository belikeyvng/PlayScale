# PlayScale

**Offline AI image upscaling, built as a fast, interactive desktop application.**

PlayScale is an Electron-based AI image upscaler powered by **Real-ESRGAN**. It provides high-quality image upscaling locally on your computer, with no upload queues, subscriptions, or cloud processing.

> **PlayScale v1.0 — Windows**
> **Download links**
   [Donwload PlayScale v.1.0 (Winx64)](https://mega.nz/file/LkxwzDLJ#1n3B1pnMR5C6oNlxeaJuYs3SDOPLAYaaZSqLixmAHxc)


---

## Features

* AI-powered image upscaling with Real-ESRGAN
* Completely offline processing
* Drag & drop image importing
* Image file browser
* Original and upscaled image previews
* Real-time upscaling progress
* Multiple Real-ESRGAN models
* Save upscaled images locally
* Completion toast notifications
* Windows notifications
* Notification and UI sounds
* Maximized desktop interface
* Smooth theme transitions
* Multiple visual themes
* Liquid Glass interface
* Custom PlayScale branding
* Hidden **VOID** theme easter egg

---

## Themes

PlayScale ships with a collection of visual themes designed to give the application completely different personalities.

Current themes include:

* **Cyber**
* **Liquid Glass**
* **Neon Arcade**
* **Aura**
* **Aquatic**
* **Frosty**
* **Forest**
* **Paper**
* **Terminal**

### VOID

PlayScale also contains a hidden theme.

Double-click the PlayScale logo and enter:

```text
joker
```

to unlock **VOID**.

---

## AI Models

PlayScale currently integrates Real-ESRGAN through the NCNN Vulkan implementation.

The bundled models include:

* `realesrgan-x4plus`
* `realesrnet-x4plus`
* `realesr-animevideov3`

The Real-ESRGAN executable and required resources are included in the repository so the application can be built without separately downloading the upscaling engine.

---

## How It Works

The application is built around a simple local processing pipeline:

```text
Image
   │
   ▼
PlayScale Renderer
   │
   │ IPC
   ▼
Electron Main Process
   │
   ▼
Real-ESRGAN NCNN Vulkan
   │
   ▼
Upscaled Image
   │
   ▼
Preview / Save
```

Images are processed locally through the bundled Real-ESRGAN executable.

---

## Tech Stack

### Application

* Electron
* JavaScript
* HTML
* CSS
* Node.js

### AI Upscaling

* Real-ESRGAN
* NCNN
* Vulkan

### Packaging

* electron-builder
* NSIS

---

## Project Structure

```text
PlayScale/
│
├── assets/
│   ├── icon.ico
│   └── sounds/
│
├── realesrgan/
│   ├── realesrgan-ncnn-vulkan.exe
│   └── models/
│
├── renderer/
│   ├── index.html
│   ├── script.js
│   └── styles/
│       └── themes/
│
├── services/
│   └── upscaler.js
│
├── main.js
├── preload.js
├── package.json
├── package-lock.json
└── .gitignore
```

---

## Requirements

For development/building:

* Windows
* Node.js
* npm
* Git

For the packaged application, users do **not** need Node.js or npm.

---

## Running PlayScale

Clone the repository and enter the project directory:

```powershell
git clone <repository-url>
cd PlayScale
```

Install dependencies:

```powershell
npm install
```

Start the development version:

```powershell
npm start
```

---

## Building PlayScale

PlayScale uses **electron-builder** to create the Windows application and installer.

Build the application:

```powershell
npm run dist
```

The generated files will appear in:

```text
release/
```

The Windows installer will look similar to:

```text
PlayScale Setup 1.0.0.exe
```

The `release/` directory is intentionally excluded from Git.

---

## Packaging Configuration

The Windows build uses NSIS and includes:

* Desktop shortcut
* Start Menu shortcut
* Custom PlayScale icon
* Custom installation directory
* Bundled Real-ESRGAN resources

The Real-ESRGAN directory is included in the packaged application through `extraResources`.

---

## Development Scripts

| Command        | Description                            |
| -------------- | -------------------------------------- |
| `npm start`    | Launch PlayScale in development        |
| `npm run dist` | Build the Windows installer            |
| `npm run pack` | Generate an unpacked application build |

---

## Git

Generated dependencies and builds are intentionally excluded from version control.

```text
node_modules/
release/
```

The Real-ESRGAN resources **are tracked** because they are required to build and run PlayScale.

`package-lock.json` is also committed to keep dependency versions reproducible.

---

## Current Platform

### Windows

**Supported**

PlayScale v1 is currently packaged for:

```text
Windows x64
```

### macOS

Not currently packaged.

### Linux

Not currently packaged.

Cross-platform support is planned for a future version.

---

## Roadmap

PlayScale v2 is planned to expand the application beyond basic image upscaling.

Potential features include:

* Batch image processing
* Processing queues
* Additional AI models
* Before/after comparison slider
* More advanced image controls
* GPU detection
* Processing history
* Improved settings
* More themes
* Theme customization
* Performance optimizations
* Automatic updates
* macOS support
* Linux support
* PlayScale Studio

---

## Performance

PlayScale is designed to perform image processing locally while keeping the interface responsive.

Real-ESRGAN runs as a separate process, allowing the Electron interface to remain interactive during upscaling.

The Liquid Glass theme uses GPU-intensive visual effects such as backdrop blur and animated ambient lighting. Other themes provide lighter alternatives for systems where maximum UI performance is preferred.

---

## Privacy

PlayScale processes images locally.

Images are **not uploaded to a PlayScale server** for processing.

No cloud account is required to use the application. Application runs completely offline.

---

## License

This project is released under the **MIT License**.

See `LICENSE` for details.

---

## Author

**Jesse Emmanuel**

PlayScale is an independent desktop application built around the idea that high-quality AI image upscaling should be accessible, local, and fun to use.

---


## Screenshots
<img width="1907" height="936" alt="Screenshot 2026-08-06 154924" src="https://github.com/user-attachments/assets/c8fbdf3c-f6c2-4ed9-97c4-92c97a64ae54" />
<img width="1682" height="982" alt="Screenshot 2026-08-06 154802" src="https://github.com/user-attachments/assets/5d4b74e1-9c80-438a-a47b-391c8111603f" />
<img width="1917" height="1001" alt="Screenshot 2026-08-06 154721" src="https://github.com/user-attachments/assets/4a389ad7-8e0c-4a58-a05d-354345030788" />
<img width="1817" height="888" alt="Screenshot 2026-08-06 154642" src="https://github.com/user-attachments/assets/909e222a-b89d-4713-8562-e35a38f1d880" />
<img width="1919" height="1000" alt="Screenshot 2026-08-06 154515" src="https://github.com/user-attachments/assets/265d3e97-6387-48e1-8917-22e91338ed03" />


## PlayScale

**Scale it. Play it.**

```text
██████╗ ██╗      █████╗ ██╗   ██╗███████╗ ██████╗ █████╗ ██╗     ███████╗
██╔══██╗██║     ██╔══██╗╚██╗ ██╔╝██╔════╝██╔════╝██╔══██╗██║     ██╔════╝
██████╔╝██║     ███████║ ╚████╔╝ ███████╗██║     ███████║██║     █████╗
██╔═══╝ ██║     ██╔══██║  ╚██╔╝  ╚════██║██║     ██╔══██║██║     ██╔══╝
██║     ███████╗██║  ██║   ██║   ███████║╚██████╗██║  ██║███████╗███████╗
╚═╝     ╚══════╝╚═╝  ╚═╝   ╚═╝   ╚══════╝ ╚═════╝╚═╝  ╚═╝╚══════╝╚══════╝
```
