# OMNIPRESENCE Deployment Script for GitHub
Write-Host "--- OMNIPRESENCE Deployment System ---" -ForegroundColor Cyan

# 1. Initialize Git if not already done
if (!(Test-Path .git)) {
    git init
    Write-Host "[+] Git initialized." -ForegroundColor Green
}

# 2. Add files and commit
git add .
git commit -m "Initial Deployment for OMNIPRESENCE Platform"
Write-Host "[+] Files staged and committed." -ForegroundColor Green

# 3. Ask for the GitHub URL
$repoUrl = Read-Host "Please paste your GitHub Repository URL (e.g., https://github.com/yourname/omnipresence-medical-hub.git)"

if ($repoUrl) {
    # Remove existing origin if it exists
    git remote remove origin 2>$null
    
    # Add new origin
    git remote add origin $repoUrl
    
    # Push
    Write-Host "[*] Pushing to GitHub..." -ForegroundColor Yellow
    git branch -M main
    git push -u origin main
    
    Write-Host "[SUCCESS] Project uploaded to GitHub!" -ForegroundColor Green
    Write-Host "Now go to your GitHub Repo -> Settings -> Pages to enable the link." -ForegroundColor Cyan
} else {
    Write-Host "[!] Deployment cancelled. No URL provided." -ForegroundColor Red
}

Pause
