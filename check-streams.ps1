# Check current streams in the backend

$baseUrl = "http://localhost:3000/api/streams"

Write-Host "`n📡 Fetching current streams from backend...`n" -ForegroundColor Cyan

try {
    $response = Invoke-RestMethod -Uri $baseUrl -Method Get
    
    Write-Host "✅ Success! Found $($response.count) streams:`n" -ForegroundColor Green
    
    if ($response.count -gt 0) {
        $response.data | ForEach-Object {
            Write-Host "─────────────────────────────────────" -ForegroundColor DarkGray
            Write-Host "ID:       " -NoNewline -ForegroundColor Yellow
            Write-Host $_.id -ForegroundColor White
            Write-Host "Name:     " -NoNewline -ForegroundColor Yellow
            Write-Host $_.name -ForegroundColor White
            Write-Host "URL:      " -NoNewline -ForegroundColor Yellow
            Write-Host $_.url -ForegroundColor White
            Write-Host "Position: " -NoNewline -ForegroundColor Yellow
            Write-Host $_.position -ForegroundColor White
            Write-Host "Enabled:  " -NoNewline -ForegroundColor Yellow
            Write-Host $_.enabled -ForegroundColor White
        }
        Write-Host "─────────────────────────────────────`n" -ForegroundColor DarkGray
    } else {
        Write-Host "No streams found in the backend.`n" -ForegroundColor Yellow
    }
} catch {
    Write-Host "❌ Error: $_`n" -ForegroundColor Red
}
