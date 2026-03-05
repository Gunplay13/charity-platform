$envFile = "c:\Users\Administrator\Downloads\Donation and charity\charity-platform\server\.env"
$content = Get-Content $envFile -Raw -Encoding UTF8
$newLine = 'DATABASE_URL="postgresql://postgres.qhkofhbzdayujbgnrxyl:CharityDB2026!1Secure@aws-1-eu-west-1.pooler.supabase.com:6543/postgres?sslmode=require&pgbouncer=true&connection_limit=1"'
$content = $content -replace 'DATABASE_URL=.*', $newLine
Set-Content -Path $envFile -Value $content -Encoding UTF8
Write-Host "Updated DATABASE_URL to use Transaction Pooler"

