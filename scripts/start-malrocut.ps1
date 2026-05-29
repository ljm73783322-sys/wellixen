$ErrorActionPreference = "Stop"
[Console]::OutputEncoding = [System.Text.Encoding]::UTF8
$OutputEncoding = [System.Text.Encoding]::UTF8

$ProjectRoot = Resolve-Path (Join-Path $PSScriptRoot "..")
$CheckScript = Join-Path $PSScriptRoot "check-env.ps1"
$BackendScript = Join-Path $PSScriptRoot "start-backend.ps1"
$FrontendScript = Join-Path $PSScriptRoot "start-frontend.ps1"

Write-Host "Malrocut is starting..."
& $CheckScript
if ($LASTEXITCODE -ne 0) {
    Write-Host "Critical checks failed. Please fix the FAIL items above, then run scripts\start-malrocut.ps1 again." -ForegroundColor Red
    exit 1
}

$PowerShellExe = "powershell.exe"
if (Get-Command pwsh -ErrorAction SilentlyContinue) {
    $PowerShellExe = "pwsh"
}

Start-Process $PowerShellExe -ArgumentList @("-NoExit", "-ExecutionPolicy", "Bypass", "-File", $BackendScript) -WorkingDirectory $ProjectRoot
Start-Process $PowerShellExe -ArgumentList @("-NoExit", "-ExecutionPolicy", "Bypass", "-File", $FrontendScript) -WorkingDirectory $ProjectRoot

Start-Sleep -Seconds 5
Start-Process "http://localhost:3000"

Write-Host "If the browser does not open, visit http://localhost:3000"
Write-Host "Backend docs: http://127.0.0.1:8000/docs"
