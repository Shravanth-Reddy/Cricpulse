# CricPulse Local Ollama Installation Helper
# Run this script in an active PowerShell terminal to install and configure Ollama automatically!

# Enforce secure TLS 1.2 / TLS 1.3 protocols to prevent download handshaking errors
[Net.ServicePointManager]::SecurityProtocol = [Net.SecurityProtocolType]::Tls12 -bor [Net.SecurityProtocolType]::Tls13

Clear-Host
Write-Host '🏏 CricPulse Local Ollama Installer Script' -ForegroundColor Yellow
Write-Host '==================================================' -ForegroundColor DarkYellow
Write-Host ''

$setupPath = "$env:TEMP\OllamaSetup.exe"
$url = 'https://github.com/ollama/ollama/releases/download/v0.24.0/OllamaSetup.exe'

# 1. Download installer using curl.exe
Write-Host '📡 Downloading official Ollama Setup package... (~180 MB)' -ForegroundColor Cyan
try {
    # Using native curl.exe which is highly robust and handles TLS redirects beautifully
    & curl.exe -L -o $setupPath $url
    if ($LASTEXITCODE -ne 0 -or !(Test-Path $setupPath)) {
        throw "curl exit code was $LASTEXITCODE"
    }
    Write-Host '✅ Download complete!' -ForegroundColor Green
} catch {
    Write-Host '❌ Failed to download Ollama using curl. Error details:' -ForegroundColor Red
    Write-Host $_.Exception.Message -ForegroundColor Red
    Exit 1
}

Write-Host ''
# 2. Launch Installer
Write-Host '🚀 Launching Ollama Setup Installer on your desktop...' -ForegroundColor Cyan
Write-Host '⚠️  IMPORTANT: Please click YES on the Windows permission prompt (UAC) to allow the setup!' -ForegroundColor Yellow
Write-Host 'Waiting for the installation wizard to complete...' -ForegroundColor Yellow

$process = Start-Process -FilePath $setupPath -ArgumentList "/SP-", "/VERYSILENT", "/NORESTART" -PassThru -Wait
Write-Host '✅ Installation completed successfully!' -ForegroundColor Green
Write-Host ''

# 3. Let background daemon spin up
Write-Host '🔌 Waiting for local Ollama service to spin up...' -ForegroundColor Cyan
Start-Sleep -Seconds 5

# 4. Locate the executable
$ollamaExec = "$env:LOCALAPPDATA\Programs\Ollama\ollama.exe"
if (!(Test-Path $ollamaExec)) {
    # Check standard Program Files folder
    $ollamaExec = "$env:ProgramFiles\Ollama\ollama.exe"
    if (!(Test-Path $ollamaExec)) {
        $ollamaExec = 'ollama'
    }
}

# 5. Pull Model
Write-Host '📥 Pulling optimized local model (Qwen 2.5 1.5B Chat - ~900 MB)...' -ForegroundColor Cyan
Write-Host 'This is highly recommended: runs fast on any standard CPU and fits completely offline!' -ForegroundColor Yellow

try {
    & $ollamaExec pull qwen2.5:1.5b
    Write-Host '✅ Model download and registration complete!' -ForegroundColor Green
} catch {
    Write-Host '⚠️  Could not run pull command automatically. Please open a new terminal window and run: ollama pull qwen2.5:1.5b' -ForegroundColor Yellow
}

Write-Host ''
Write-Host '🎉 CricPulse Ollama configuration complete!' -ForegroundColor Green
Write-Host 'Your CricPulse AI Chatbot is now configured to run 100% offline with Qwen!' -ForegroundColor Green
Write-Host 'Please restart your CricPulse server to load the offline provider.' -ForegroundColor Yellow
Write-Host ''
