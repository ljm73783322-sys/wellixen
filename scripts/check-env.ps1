$ErrorActionPreference = "Continue"
[Console]::OutputEncoding = [System.Text.Encoding]::UTF8
$OutputEncoding = [System.Text.Encoding]::UTF8

$CriticalFailures = 0
$ProjectRoot = Resolve-Path (Join-Path $PSScriptRoot "..")

function Pass($Message) { Write-Host "PASS: $Message" -ForegroundColor Green }
function Warn($Message) { Write-Host "WARN: $Message" -ForegroundColor Yellow }
function Fail($Message) { Write-Host "FAIL: $Message" -ForegroundColor Red; $script:CriticalFailures++ }

function Test-CommandVersion($CommandName, $DisplayName, $VersionArgs) {
    $Command = Get-Command $CommandName -ErrorAction SilentlyContinue
    if (-not $Command) {
        Fail "$DisplayName not found."
        return
    }

    try {
        $Version = (& $CommandName @VersionArgs 2>&1 | Select-Object -First 1)
        Pass "$DisplayName found ($Version)"
    } catch {
        Pass "$DisplayName found"
    }
}

function Test-PortAvailable($Port) {
    try {
        $Listener = [System.Net.Sockets.TcpListener]::new([System.Net.IPAddress]::Loopback, $Port)
        $Listener.Start()
        $Listener.Stop()
        Pass "Port $Port is available"
    } catch {
        Warn "Port $Port may already be in use. Close the existing app or choose another port."
    }
}

Pass "PowerShell version $($PSVersionTable.PSVersion)"
Test-CommandVersion "python" "Python" @("--version")
Test-CommandVersion "node" "Node" @("--version")
Test-CommandVersion "npm" "npm" @("--version")

if (Get-Command ffmpeg -ErrorAction SilentlyContinue) {
    Pass "ffmpeg found"
} else {
    Warn "ffmpeg not found. Rendering may fail."
}

if (Get-Command ffprobe -ErrorAction SilentlyContinue) {
    Pass "ffprobe found"
} else {
    Warn "ffprobe not found. Video probing may fail."
}

$BackendDir = Join-Path $ProjectRoot "backend"
$FrontendDir = Join-Path $ProjectRoot "frontend"
$JobsDir = Join-Path $BackendDir "storage\jobs"

if (Test-Path $BackendDir) { Pass "backend folder exists" } else { Fail "backend folder is missing" }
if (Test-Path $FrontendDir) { Pass "frontend folder exists" } else { Fail "frontend folder is missing" }

try {
    if (-not (Test-Path $JobsDir)) {
        New-Item -ItemType Directory -Path $JobsDir -Force | Out-Null
    }
    if (Test-Path $JobsDir) { Pass "backend/storage/jobs exists or was created" } else { Fail "backend/storage/jobs could not be created" }
} catch {
    Fail "backend/storage/jobs could not be created: $($_.Exception.Message)"
}

Test-PortAvailable 8000
Test-PortAvailable 3000

if ($CriticalFailures -gt 0) {
    Write-Host "FAIL: Critical environment checks failed. Fix the FAIL items and run this script again." -ForegroundColor Red
    exit 1
}

Write-Host "PASS: Critical environment checks passed." -ForegroundColor Green
exit 0
