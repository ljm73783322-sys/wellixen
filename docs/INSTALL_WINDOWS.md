# Malrocut Windows Beta Installation Guide

Malrocut 0.1.0-beta is beta software. It is intended for early users who can accept setup support, occasional rendering failures, and changing features before the full installer is released.

## Required OS

- Windows 10 or Windows 11

## Required tools

- Python 3.10+
- Node.js LTS, including npm
- FFmpeg, including ffmpeg and ffprobe on PATH
- Git is optional, but useful for receiving updates

## How to run

1. Open PowerShell.
2. Change to the project folder:

   ```powershell
   cd C:\path\to\malrocut-ai-mvp
   ```

3. Allow scripts for this PowerShell session only:

   ```powershell
   Set-ExecutionPolicy -Scope Process Bypass
   ```

4. Check the environment:

   ```powershell
   .\scripts\check-env.ps1
   ```

5. Start Malrocut:

   ```powershell
   .\scripts\start-malrocut.ps1
   ```

## URLs

- Frontend URL: <http://localhost:3000>
- Backend URL: <http://127.0.0.1:8000>
- API docs URL: <http://127.0.0.1:8000/docs>
- Health URL: <http://127.0.0.1:8000/api/health>

## Common troubleshooting

### ffmpeg not found

Install FFmpeg for Windows and add its `bin` folder to PATH. Missing FFmpeg is shown as WARN because the app can start, but rendering may fail until FFmpeg is available.

### npm not found

Install Node.js LTS from the official Node.js website. Restart PowerShell after installation and run `node --version` and `npm --version`.

### Python not found

Install Python 3.10 or newer. During installation, enable the option that adds Python to PATH. Restart PowerShell and run `python --version`.

### Port already in use

Malrocut uses port 8000 for the backend and port 3000 for the frontend. Close any existing app using those ports, then run `.\scripts\start-malrocut.ps1` again.

### Korean text is garbled in PowerShell

The startup scripts set UTF-8 console output automatically. If Korean text is still garbled, use Windows Terminal or PowerShell 7, then run:

```powershell
chcp 65001
```

## Beta notice

This package is a practical Windows beta developer package, not a full installer. Customers may need help installing Python, Node.js, and FFmpeg. Confirm the customer's environment before selling or delivering setup support.
