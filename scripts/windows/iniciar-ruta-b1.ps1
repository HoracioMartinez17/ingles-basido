# Ruta B1: arranca todo lo necesario para practicar y abre la app.
#   1. Ollama (si no está ya en marcha)
#   2. El servidor del tutor (Whisper + Kokoro), en una ventana minimizada
#   3. La app en el navegador, en la pantalla «Hablar»
# Lo lanza el acceso directo del escritorio (crear-acceso-directo.bat).

# La web que se abre está en app-url.txt (se lee después de actualizar el proyecto,
# así un cambio de dirección llega solo con el git pull).

$ErrorActionPreference = "SilentlyContinue"
$Root = Resolve-Path (Join-Path $PSScriptRoot "..\..")
Set-Location $Root
$Host.UI.RawUI.WindowTitle = "Ruta B1 - arrancando"

function Test-Url($url) {
    try { Invoke-WebRequest -Uri $url -UseBasicParsing -TimeoutSec 2 | Out-Null; return $true } catch { return $false }
}

function Wait-Url($url, $seconds) {
    for ($i = 0; $i -lt $seconds; $i++) {
        if (Test-Url $url) { return $true }
        Start-Sleep -Seconds 1
    }
    return $false
}

Write-Host ""
Write-Host "  Ruta B1 - preparando tu tutor" -ForegroundColor Cyan
Write-Host ""

# ---------- 0. Actualizar el proyecto (si hay Git) ----------
if (Get-Command git -ErrorAction SilentlyContinue) {
    # La versión buena es la rama principal (main): si no hay cambios locales, se usa esa
    if (-not (git status --porcelain 2>$null)) {
        git fetch --quiet origin main 2>$null
        git checkout --quiet main 2>$null
        if ($LASTEXITCODE -ne 0) { git checkout --quiet -b main --track origin/main 2>$null }
    }
    git pull --ff-only --quiet 2>$null
    if ($LASTEXITCODE -eq 0) { Write-Host "  [ok] Proyecto al día" -ForegroundColor Green }
}

# ---------- 1. Ollama ----------
if (Test-Url "http://127.0.0.1:11434/api/tags") {
    Write-Host "  [ok] Ollama ya estaba en marcha" -ForegroundColor Green
} else {
    Write-Host "  ...  Abriendo Ollama"
    $ollamaApp = Join-Path $env:LOCALAPPDATA "Programs\Ollama\ollama app.exe"
    if (Test-Path $ollamaApp) {
        Start-Process $ollamaApp
    } elseif (Get-Command ollama -ErrorAction SilentlyContinue) {
        Start-Process ollama -ArgumentList "serve" -WindowStyle Hidden
    } else {
        Write-Host "  [!!] No encuentro Ollama. Instálalo desde https://ollama.com" -ForegroundColor Red
    }
    if (Wait-Url "http://127.0.0.1:11434/api/tags" 30) {
        Write-Host "  [ok] Ollama listo" -ForegroundColor Green
    } else {
        Write-Host "  [!!] Ollama no responde todavía; la app te avisará" -ForegroundColor Yellow
    }
}

# ---------- 2. Servidor del tutor ----------
if (Test-Url "http://127.0.0.1:8765/health") {
    Write-Host "  [ok] El tutor ya estaba en marcha" -ForegroundColor Green
} else {
    $python = (Get-Command python -ErrorAction SilentlyContinue).Source
    if (-not $python) { $python = (Get-Command py -ErrorAction SilentlyContinue).Source }
    if (-not $python) {
        Write-Host "  [!!] No encuentro Python. Instálalo desde https://www.python.org (marca 'Add to PATH')" -ForegroundColor Red
    } else {
        # Primera vez: instala lo que falta (Kokoro y Whisper)
        & $python -c "import kokoro_onnx, faster_whisper" 2>$null
        if ($LASTEXITCODE -ne 0) {
            Write-Host "  ...  Primera vez: instalando la voz y el reconocimiento (unos minutos)"
            & $python -m pip install -r "scripts\tutor\requirements.txt"
        }
        Write-Host "  ...  Arrancando el tutor (ventana minimizada 'Ruta B1 - tutor')"
        Start-Process -FilePath "cmd.exe" -WorkingDirectory $Root -WindowStyle Minimized `
            -ArgumentList "/k", "title Ruta B1 - tutor && `"$python`" scripts\tutor\server.py --preload"
        if (Wait-Url "http://127.0.0.1:8765/health" 30) {
            Write-Host "  [ok] Tutor listo" -ForegroundColor Green
        } else {
            Write-Host "  [!!] El tutor tarda en arrancar; mira la ventana 'Ruta B1 - tutor'" -ForegroundColor Yellow
        }
    }
}

# ---------- 3. La app ----------
$AppUrl = "https://ingles-basido-2zt.pages.dev/hablar"
$UrlFile = Join-Path $PSScriptRoot "app-url.txt"
if (Test-Path $UrlFile) {
    $line = (Get-Content $UrlFile | Where-Object { $_ -match '^\s*https?://' } | Select-Object -First 1)
    if ($line) { $AppUrl = $line.Trim() }
}
Write-Host "  ...  Abriendo la app"
Start-Process $AppUrl
Write-Host ""
Write-Host "  Listo. Para apagar el tutor, cierra la ventana 'Ruta B1 - tutor'." -ForegroundColor Cyan
Start-Sleep -Seconds 3
