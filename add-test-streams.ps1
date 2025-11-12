# PowerShell script to add test streams to the Amagi platform

$baseUrl = "http://localhost:3000/api/streams"

# Stream 1 - Position 0 (Top Left)
$stream1 = @{
    name = "Stream 1"
    url = "rtmp://localhost:1935/live/stream1"
    position = 0
    enabled = $true
} | ConvertTo-Json

# Stream 2 - Position 1 (Top Right)
$stream2 = @{
    name = "Stream 2"
    url = "rtmp://localhost:1935/live/stream2"
    position = 1
    enabled = $true
} | ConvertTo-Json

# Stream 3 - Position 2 (Bottom Left)
$stream3 = @{
    name = "Stream 3"
    url = "rtmp://localhost:1935/live/stream3"
    position = 2
    enabled = $true
} | ConvertTo-Json

# Stream 4 - Position 3 (Bottom Right)
$stream4 = @{
    name = "Stream 4"
    url = "rtmp://localhost:1935/live/stream4"
    position = 3
    enabled = $true
} | ConvertTo-Json

Write-Host "`n🎬 Adding Test Streams to Amagi Platform...`n" -ForegroundColor Cyan

# Add Stream 1
Write-Host "Adding Stream 1..." -ForegroundColor Yellow
$response1 = Invoke-RestMethod -Uri $baseUrl -Method Post -Body $stream1 -ContentType "application/json"
Write-Host "✓ Stream 1 added: $($response1.data.name)" -ForegroundColor Green

# Add Stream 2
Write-Host "Adding Stream 2..." -ForegroundColor Yellow
$response2 = Invoke-RestMethod -Uri $baseUrl -Method Post -Body $stream2 -ContentType "application/json"
Write-Host "✓ Stream 2 added: $($response2.data.name)" -ForegroundColor Green

# Add Stream 3
Write-Host "Adding Stream 3..." -ForegroundColor Yellow
$response3 = Invoke-RestMethod -Uri $baseUrl -Method Post -Body $stream3 -ContentType "application/json"
Write-Host "✓ Stream 3 added: $($response3.data.name)" -ForegroundColor Green

# Add Stream 4
Write-Host "Adding Stream 4..." -ForegroundColor Yellow
$response4 = Invoke-RestMethod -Uri $baseUrl -Method Post -Body $stream4 -ContentType "application/json"
Write-Host "✓ Stream 4 added: $($response4.data.name)" -ForegroundColor Green

Write-Host "`n✅ All 4 test streams added successfully!`n" -ForegroundColor Green
Write-Host "📍 Stream Positions:" -ForegroundColor Cyan
Write-Host "   Position 0: Stream 1 - Top Left" -ForegroundColor White
Write-Host "   Position 1: Stream 2 - Top Right" -ForegroundColor White
Write-Host "   Position 2: Stream 3 - Bottom Left" -ForegroundColor White
Write-Host "   Position 3: Stream 4 - Bottom Right" -ForegroundColor White
Write-Host "`n🌐 Check the Admin or Client Dashboard to see the streams!`n" -ForegroundColor Cyan
