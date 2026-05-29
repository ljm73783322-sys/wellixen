$ErrorActionPreference = "Stop"
[Console]::OutputEncoding = [System.Text.Encoding]::UTF8
$OutputEncoding = [System.Text.Encoding]::UTF8

function Fail($Message) {
    Write-Host "FAIL: $Message" -ForegroundColor Red
    exit 1
}

$ProjectRoot = Resolve-Path (Join-Path $PSScriptRoot "..")
$FrontendDir = Join-Path $ProjectRoot "frontend"

if (-not (Test-Path $FrontendDir)) { Fail "frontend folder was not found." }
if (-not (Get-Command node -ErrorAction SilentlyContinue)) { Fail "Node.js was not found. Install Node.js LTS and try again." }
if (-not (Get-Command npm -ErrorAction SilentlyContinue)) { Fail "npm was not found. Install Node.js LTS and try again." }

Set-Location $FrontendDir

if (-not (Test-Path (Join-Path $FrontendDir "node_modules"))) {
    Write-Host "Installing frontend packages..."
    npm install
}

Write-Host "Frontend URL: http://localhost:3000"
npm run dev
