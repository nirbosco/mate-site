# Mate installer for Windows.  Usage (PowerShell):  irm https://mate.nirbosco.com/install.ps1 | iex
# Downloads Mate into Documents\Mate and checks what you need. Installs nothing without telling you.
$ErrorActionPreference = "Stop"
$Url  = if ($env:MATE_URL) { $env:MATE_URL } else { "https://mate.nirbosco.com/mate.zip" }
$Docs = [Environment]::GetFolderPath("MyDocuments")
$Dest = if ($env:MATE_DIR) { $env:MATE_DIR } else { Join-Path $Docs "Mate" }
function Ok($t)   { Write-Host "  [v] $t" -ForegroundColor Green }
function Miss($t) { Write-Host "  [ ] $t" -ForegroundColor Yellow }

Write-Host ""; Write-Host "Mate"; Write-Host "----"
Write-Host "Checking what you have:"
$need = $false
if ((Get-Command claude -ErrorAction SilentlyContinue) -or (Test-Path "$env:LOCALAPPDATA\AnthropicClaude")) { Ok "Claude (app or Claude Code)" }
else { Miss "Claude is missing. Download the app: https://claude.ai/download (a Pro or Max plan is required)"; $need = $true }
if (Get-Command python3 -ErrorAction SilentlyContinue) { Ok "Python 3" }
else { Miss "Python 3 is missing. Install 'Python 3.13' from the Microsoft Store"; $need = $true }
if (Get-Command node -ErrorAction SilentlyContinue) { Ok "Node.js" }
else { Miss "Node.js is missing. Download the LTS version: https://nodejs.org"; $need = $true }
if (Get-Command git -ErrorAction SilentlyContinue) { Ok "Git" }
else { Miss "Git is missing. Download it: https://git-scm.com/download/win"; $need = $true }

Write-Host ""
if (Test-Path $Dest) {
  Write-Host "A Mate folder already exists at: $Dest"
  Write-Host "To avoid overwriting your memory and projects, nothing was downloaded."
  return
}
Write-Host "Downloading Mate to: $Dest"
$tmp = Join-Path $env:TEMP ("mate-" + [guid]::NewGuid())
New-Item -ItemType Directory -Path $tmp | Out-Null
Invoke-WebRequest -Uri $Url -OutFile (Join-Path $tmp "mate.zip") -UseBasicParsing
Expand-Archive -Path (Join-Path $tmp "mate.zip") -DestinationPath $tmp
Move-Item (Join-Path $tmp "Mate") $Dest
Remove-Item $tmp -Recurse -Force
Ok "Mate is installed"
Write-Host ""
Write-Host "Getting started:"
Write-Host "  1. Open the Claude app, go to the Code tab, and choose the folder: $Dest"
Write-Host "  2. Type: תכיר אותי"
if ($need) { Write-Host ""; Write-Host "Before you start, complete the items marked [ ] above." }
Start-Process explorer.exe $Dest
