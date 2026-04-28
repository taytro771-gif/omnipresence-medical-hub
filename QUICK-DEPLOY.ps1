# OMNIPRESENCE One-Click Deploy Script (V2 - Force Sync)
$repoUrl = "https://github.com/taytro771-gif/omnipresence-medical-hub.git"
Write-Host "--- OMNIPRESENCE Deployment System ---" -ForegroundColor Cyan
Write-Host "Target: $repoUrl" -ForegroundColor Gray

# 1. Initialize Git if not already done
if (!(Test-Path .git)) {
    git init
    Write-Host "[+] Git initialized." -ForegroundColor Green
}

# 2. Add files and commit
git add .
git commit -m "Deployment for OMNIPRESENCE Platform"
Write-Host "[+] Files staged and committed." -ForegroundColor Green

# 3. Add remote and push
git remote remove origin 2>$null
git remote add origin $repoUrl
git branch -M main

Write-Host "[*] Synchronizing with GitHub (Force)... Please wait." -ForegroundColor Yellow
# Using --force to overwrite initial README/License if they exist
git push -u origin main --force

if ($LASTEXITCODE -eq 0) {
    Write-Host "`n[SUCCESS] Project uploaded to GitHub!" -ForegroundColor Green
    Write-Host "----------------------------------------------------"
    Write-Host "Your site will be live soon at:" -ForegroundColor Cyan
    Write-Host "https://taytro771-gif.github.io/omnipresence-medical-hub/" -ForegroundColor Green
    Write-Host "----------------------------------------------------"
    Write-Host "Note: You must enable 'GitHub Pages' in your Repo Settings -> Pages." -ForegroundColor Yellow
} else {
    Write-Host "[!] Deployment failed. Check your internet or GitHub permissions." -ForegroundColor Red
}

Write-Host "`nPress any key to close..."
$null = $Host.UI.RawUI.ReadKey("NoEcho,IncludeKeyDown")
