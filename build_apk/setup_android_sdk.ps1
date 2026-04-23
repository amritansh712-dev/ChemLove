# setup_android_sdk.ps1
# Automatically downloads Android SDK command-line tools and installs 
# the required components to build a Cordova APK
# Run this script from: build_apk\ folder

$ErrorActionPreference = "Stop"

$SDK_ROOT = "$env:USERPROFILE\AppData\Local\Android\Sdk"
$CMDLINE_TOOLS_URL = "https://dl.google.com/android/repository/commandlinetools-win-12266719_latest.zip"
$CMDLINE_ZIP = "$env:TEMP\cmdline-tools.zip"
$JAVA_HOME = "C:\Program Files\Java\jdk-25"

Write-Host "==================================================" -ForegroundColor Cyan
Write-Host "  ChemLove APK - Android SDK Setup" -ForegroundColor Cyan  
Write-Host "==================================================" -ForegroundColor Cyan

# Step 1: Set JAVA_HOME
Write-Host "`n[1/5] Setting JAVA_HOME..." -ForegroundColor Yellow
if (-not (Test-Path $JAVA_HOME)) {
    Write-Host "ERROR: JDK not found at $JAVA_HOME" -ForegroundColor Red
    Write-Host "Please install Java JDK 17+ from https://adoptium.net"
    exit 1
}
[System.Environment]::SetEnvironmentVariable("JAVA_HOME", $JAVA_HOME, "User")
$env:JAVA_HOME = $JAVA_HOME
$env:PATH = "$JAVA_HOME\bin;$env:PATH"
Write-Host "  JAVA_HOME set to: $JAVA_HOME" -ForegroundColor Green

# Step 2: Create SDK directory
Write-Host "`n[2/5] Setting up Android SDK root..." -ForegroundColor Yellow
New-Item -ItemType Directory -Force -Path $SDK_ROOT | Out-Null
New-Item -ItemType Directory -Force -Path "$SDK_ROOT\cmdline-tools" | Out-Null
[System.Environment]::SetEnvironmentVariable("ANDROID_HOME", $SDK_ROOT, "User")
[System.Environment]::SetEnvironmentVariable("ANDROID_SDK_ROOT", $SDK_ROOT, "User")
$env:ANDROID_HOME = $SDK_ROOT
$env:ANDROID_SDK_ROOT = $SDK_ROOT
Write-Host "  Android SDK root: $SDK_ROOT" -ForegroundColor Green

# Step 3: Download cmdline-tools
Write-Host "`n[3/5] Downloading Android cmdline-tools (~140MB)..." -ForegroundColor Yellow
Write-Host "  URL: $CMDLINE_TOOLS_URL"
Write-Host "  Saving to: $CMDLINE_ZIP"
$webClient = New-Object System.Net.WebClient
$webClient.DownloadFile($CMDLINE_TOOLS_URL, $CMDLINE_ZIP)
Write-Host "  Download complete!" -ForegroundColor Green

# Step 4: Extract cmdline-tools
Write-Host "`n[4/5] Extracting cmdline-tools..." -ForegroundColor Yellow
$extractDir = "$env:TEMP\cmdline-extract"
if (Test-Path $extractDir) { Remove-Item $extractDir -Recurse -Force }
Expand-Archive -Path $CMDLINE_ZIP -DestinationPath $extractDir -Force

# Move to proper SDK location (must be at cmdline-tools\latest\)
$latestDir = "$SDK_ROOT\cmdline-tools\latest"
if (Test-Path $latestDir) { Remove-Item $latestDir -Recurse -Force }
Move-Item "$extractDir\cmdline-tools" $latestDir
Write-Host "  Extracted to: $latestDir" -ForegroundColor Green

# Add to PATH
$sdkmanager = "$latestDir\bin\sdkmanager.bat"
$env:PATH = "$latestDir\bin;$SDK_ROOT\platform-tools;$env:PATH"

# Step 5: Install required SDK components
Write-Host "`n[5/5] Installing SDK components (accept licenses)..." -ForegroundColor Yellow
Write-Host "  This will install: platform-tools, build-tools 34.0.0, android-36" -ForegroundColor Gray

# Accept all licenses automatically
$yes = "y`ny`ny`ny`ny`ny`ny" 
$yes | & $sdkmanager --licenses 2>&1 | Out-Null
Write-Host "  Licenses accepted." -ForegroundColor Green

Write-Host "  Installing platform-tools..." -ForegroundColor Gray
& $sdkmanager "platform-tools" 2>&1 | Select-Object -Last 3

Write-Host "  Installing build-tools 34.0.0..." -ForegroundColor Gray
& $sdkmanager "build-tools;34.0.0" 2>&1 | Select-Object -Last 3

Write-Host "  Installing android-36 platform..." -ForegroundColor Gray
& $sdkmanager "platforms;android-36" 2>&1 | Select-Object -Last 3

Write-Host "`n==================================================" -ForegroundColor Green
Write-Host "  Android SDK setup complete!" -ForegroundColor Green
Write-Host "==================================================" -ForegroundColor Green
Write-Host ""
Write-Host "Next step - run this to build the APK:" -ForegroundColor Cyan
Write-Host "  cd ChemLoveApp" -ForegroundColor White
Write-Host "  `$env:JAVA_HOME='$JAVA_HOME'" -ForegroundColor White
Write-Host "  `$env:ANDROID_HOME='$SDK_ROOT'" -ForegroundColor White
Write-Host "  `$env:PATH='$latestDir\bin;$SDK_ROOT\platform-tools;' + `$env:PATH" -ForegroundColor White
Write-Host "  cordova build android" -ForegroundColor White
