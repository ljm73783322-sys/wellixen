$ErrorActionPreference = "Stop"
[Console]::OutputEncoding = [System.Text.Encoding]::UTF8
$OutputEncoding = [System.Text.Encoding]::UTF8

function Fail($Message) {
    Write-Host "FAIL: $Message" -ForegroundColor Red
    exit 1
}

$ProjectRoot = Resolve-Path (Join-Path $PSScriptRoot "..")
$BackendDir = Join-Path $ProjectRoot "backend"
$RequirementsFile = Join-Path $BackendDir "requirements.txt"
$VenvDir = Join-Path $BackendDir ".venv"
$ActivateScript = Join-Path $VenvDir "Scripts\Activate.ps1"

if (-not (Test-Path (Join-Path $ProjectRoot "scripts"))) { Fail "Project root was not detected." }
if (-not (Test-Path $BackendDir)) { Fail "backend folder was not found." }
if (-not (Get-Command python -ErrorAction SilentlyContinue)) { Fail "Python was not found. Install Python 3.10+ and try again." }

Set-Location $BackendDir

if (-not (Test-Path $VenvDir)) {
    Write-Host "Creating backend virtual environment..."
    python -m venv $VenvDir
}

if (-not (Test-Path $ActivateScript)) { Fail "Virtual environment activation script was not found." }
. $ActivateScript

python -m pip install --upgrade pip
if (Test-Path $RequirementsFile) {
    Write-Host "Installing backend requirements..."
    python -m pip install -r $RequirementsFile
}

if (-not (Get-Command ffmpeg -ErrorAction SilentlyContinue)) {
    Write-Host "WARN: ffmpeg not found. Rendering may fail." -ForegroundColor Yellow
}
if (-not (Get-Command ffprobe -ErrorAction SilentlyContinue)) {
    Write-Host "WARN: ffprobe not found. Video probing may fail." -ForegroundColor Yellow
}

Write-Host "Backend URL: http://127.0.0.1:8000"
Write-Host "API Docs: http://127.0.0.1:8000/docs"
Write-Host "Health: http://127.0.0.1:8000/api/health"
python -m uvicorn app.main:app --reload --host 127.0.0.1 --port 8000
