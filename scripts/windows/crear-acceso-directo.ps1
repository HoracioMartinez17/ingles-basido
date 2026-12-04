# Crea en el escritorio el acceso directo "Ruta B1" (doble clic = todo arrancado).
$Root = Resolve-Path (Join-Path $PSScriptRoot "..\..")
$Script = Join-Path $PSScriptRoot "iniciar-ruta-b1.ps1"
$Icon = Join-Path $PSScriptRoot "ruta-b1.ico"
$Desktop = [Environment]::GetFolderPath("Desktop")
$Link = Join-Path $Desktop "Ruta B1.lnk"

$shell = New-Object -ComObject WScript.Shell
$shortcut = $shell.CreateShortcut($Link)
$shortcut.TargetPath = "powershell.exe"
$shortcut.Arguments = "-NoProfile -ExecutionPolicy Bypass -File `"$Script`""
$shortcut.WorkingDirectory = "$Root"
$shortcut.IconLocation = "$Icon,0"
$shortcut.Description = "Arranca Ollama y el tutor y abre Ruta B1"
$shortcut.WindowStyle = 7  # minimizada
$shortcut.Save()

Write-Host ""
Write-Host "  Acceso directo creado en el escritorio: Ruta B1" -ForegroundColor Green
Write-Host "  Haz doble clic en él cuando quieras practicar."
Write-Host ""
