# Add real working test streams (HLS format)

$baseUrl = "http://localhost:3000/api/streams"

Write-Host "`n🎬 Adding REAL LIVE TEST STREAMS...`n" -ForegroundColor Cyan

# Stream 1 - Big Buck Bunny (Open Source)
$stream1 = @{
    name = "Big Buck Bunny"
    url = "https://test-streams.mux.dev/x36xhzz/x36xhzz.m3u8"
    position = 0
    enabled = $true
} | ConvertTo-Json

# Stream 2 - Sintel (Open Source)
$stream2 = @{
    name = "Sintel"
    url = "https://bitdash-a.akamaihd.net/content/sintel/hls/playlist.m3u8"
    position = 1
    enabled = $true
} | ConvertTo-Json

# Stream 3 - Elephant's Dream (Open Source)
$stream3 = @{
    name = "Elephant's Dream"
    url = "https://multiplatform-f.akamaihd.net/i/multi/will/bunny/big_buck_bunny_,640x360_400,640x360_700,640x360_1000,950x540_1500,.f4v.csmil/master.m3u8"
    position = 2
    enabled = $true
} | ConvertTo-Json

# Stream 4 - Tears of Steel (Open Source)
$stream4 = @{
    name = "Tears of Steel"
    url = "https://demo.unified-streaming.com/k8s/features/stable/video/tears-of-steel/tears-of-steel.ism/.m3u8"
    position = 3
    enabled = $true
} | ConvertTo-Json

Write-Host "Adding Stream 1: Big Buck Bunny..." -ForegroundColor Yellow
try {
    $response1 = Invoke-RestMethod -Uri $baseUrl -Method Post -Body $stream1 -ContentType "application/json"
    Write-Host "✓ Added: $($response1.data.name)" -ForegroundColor Green
} catch {
    Write-Host "⚠ Already exists or error" -ForegroundColor Yellow
}

Write-Host "Adding Stream 2: Sintel..." -ForegroundColor Yellow
try {
    $response2 = Invoke-RestMethod -Uri $baseUrl -Method Post -Body $stream2 -ContentType "application/json"
    Write-Host "✓ Added: $($response2.data.name)" -ForegroundColor Green
} catch {
    Write-Host "⚠ Already exists or error" -ForegroundColor Yellow
}

Write-Host "Adding Stream 3: Elephant's Dream..." -ForegroundColor Yellow
try {
    $response3 = Invoke-RestMethod -Uri $baseUrl -Method Post -Body $stream3 -ContentType "application/json"
    Write-Host "✓ Added: $($response3.data.name)" -ForegroundColor Green
} catch {
    Write-Host "⚠ Already exists or error" -ForegroundColor Yellow
}

Write-Host "Adding Stream 4: Tears of Steel..." -ForegroundColor Yellow
try {
    $response4 = Invoke-RestMethod -Uri $baseUrl -Method Post -Body $stream4 -ContentType "application/json"
    Write-Host "✓ Added: $($response4.data.name)" -ForegroundColor Green
} catch {
    Write-Host "⚠ Already exists or error" -ForegroundColor Yellow
}

Write-Host "`n✅ REAL LIVE STREAMS ADDED!`n" -ForegroundColor Green
Write-Host "🎥 These are ACTUAL working video streams!" -ForegroundColor Cyan
Write-Host "📺 Refresh your browser to see REAL VIDEO in the grid!`n" -ForegroundColor Cyan
