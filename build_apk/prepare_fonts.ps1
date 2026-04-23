# prepare_fonts.ps1
# Downloads Google Fonts as base64 and embeds them into chemlove1.html

Write-Host "🔤 Downloading fonts as base64..." -ForegroundColor Cyan

$fonts = @(
    @{ url = "https://fonts.gstatic.com/s/dmsans/v17/rP2tp2ywxg089UriI5-g4vlH9VoD8CmcqZG40F9JadbnoEwAopxhTg.ttf"; weight = 400; family = "DM Sans" },
    @{ url = "https://fonts.gstatic.com/s/dmsans/v17/rP2tp2ywxg089UriI5-g4vlH9VoD8CmcqZG40F9JadbnoEwAkJxhTg.ttf"; weight = 500; family = "DM Sans" },
    @{ url = "https://fonts.gstatic.com/s/dmsans/v17/rP2tp2ywxg089UriI5-g4vlH9VoD8CmcqZG40F9JadbnoEwAfJthTg.ttf"; weight = 600; family = "DM Sans" },
    @{ url = "https://fonts.gstatic.com/s/dmsans/v17/rP2tp2ywxg089UriI5-g4vlH9VoD8CmcqZG40F9JadbnoEwARZthTg.ttf"; weight = 700; family = "DM Sans" },
    @{ url = "https://fonts.gstatic.com/s/dmsans/v17/rP2tp2ywxg089UriI5-g4vlH9VoD8CmcqZG40F9JadbnoEwAIpthTg.ttf"; weight = 800; family = "DM Sans" },
    @{ url = "https://fonts.gstatic.com/s/jetbrainsmono/v24/tDbY2o-flEEny0FZhsfKu5WU4zr3E_BX0PnT8RD8-qxjPQ.ttf"; weight = 500; family = "JetBrains Mono" },
    @{ url = "https://fonts.gstatic.com/s/jetbrainsmono/v24/tDbY2o-flEEny0FZhsfKu5WU4zr3E_BX0PnT8RD8L6tjPQ.ttf"; weight = 700; family = "JetBrains Mono" }
)

$fontCss = ""
foreach ($f in $fonts) {
    Write-Host "  Downloading $($f.family) weight $($f.weight)..." -ForegroundColor Gray
    try {
        $bytes = (Invoke-WebRequest -Uri $f.url -UseBasicParsing).Content
        $b64 = [Convert]::ToBase64String($bytes)
        $fontCss += "@font-face{font-family:'$($f.family)';font-style:normal;font-weight:$($f.weight);src:url(data:font/truetype;base64,$b64) format('truetype');}`n"
        Write-Host "  ✅ Done ($($bytes.Length) bytes)" -ForegroundColor Green
    } catch {
        Write-Host "  ❌ Failed: $_" -ForegroundColor Red
    }
}

Write-Host "`n📄 Reading source HTML..." -ForegroundColor Cyan
$srcPath = "..\chemlove1.html"
$html = [System.IO.File]::ReadAllText($srcPath, [System.Text.Encoding]::UTF8)

# Replace the Google Fonts link with embedded @font-face CSS
$oldLink = '<link href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700;800&family=JetBrains+Mono:wght@500;700&display=swap" rel="stylesheet"/>'
$newStyle = "<style>`n$fontCss`n</style>"
$html = $html.Replace($oldLink, $newStyle)

# Add Cordova meta tags and CSP
$cordovaHead = '<meta http-equiv="Content-Security-Policy" content="default-src ''self'' data: gap: https://ssl.gstatic.com; style-src ''self'' ''unsafe-inline''; script-src ''self'' ''unsafe-inline'' ''unsafe-eval'';"/>' + "`n" + '<meta name="format-detection" content="telephone=no"/>'
$html = $html.Replace('<meta charset="UTF-8"/>', "<meta charset=`"UTF-8`"/>`n$cordovaHead")

# Output path (inside Cordova www folder)
$outPath = ".\ChemLoveApp\www\index.html"
Write-Host "`n💾 Writing offline HTML to $outPath..." -ForegroundColor Cyan
[System.IO.File]::WriteAllText($outPath, $html, [System.Text.Encoding]::UTF8)
Write-Host "✅ Offline HTML written successfully!" -ForegroundColor Green
Write-Host "   File size: $([math]::Round((Get-Item $outPath).Length / 1MB, 2)) MB" -ForegroundColor Gray
