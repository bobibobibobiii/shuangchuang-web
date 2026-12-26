# One-click publish: build static site and deploy to Cloudflare Pages
# Usage: .\deploy\publish.ps1  (or right-click -> Run with PowerShell)
#
# Auth: reads CLOUDFLARE_API_TOKEN / CLOUDFLARE_ACCOUNT_ID from .env.local
$ErrorActionPreference = "Stop"
Set-Location (Split-Path $PSScriptRoot -Parent)

Write-Host "==> Building static site..." -ForegroundColor Cyan
npm run build
if ($LASTEXITCODE -ne 0) { throw "build failed" }
if (-not (Test-Path "out")) { throw "out/ not found - build is not a static export" }

# Load Cloudflare credentials from .env.local
if (Test-Path ".env.local") {
  foreach ($line in Get-Content ".env.local") {
    if ($line -match "^\s*(CLOUDFLARE_[A-Z_]+)\s*=\s*(.+)\s*$") {
      Set-Item -Path "env:$($Matches[1])" -Value $Matches[2].Trim()
    }
  }
}
if (-not $env:CLOUDFLARE_API_TOKEN) {
  Write-Host "==> CLOUDFLARE_API_TOKEN missing in .env.local" -ForegroundColor Yellow
  exit 1
}

Write-Host "==> Deploying to Cloudflare Pages (project: bitshuangchuang)..." -ForegroundColor Cyan
npx -y wrangler pages deploy out --project-name bitshuangchuang --branch main --commit-dirty=true
if ($LASTEXITCODE -ne 0) { throw "deploy failed" }

Write-Host "==> Live at: https://bitshuangchuang.pages.dev" -ForegroundColor Green
