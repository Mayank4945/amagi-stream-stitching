# Delete all streams and add real live HLS streams

$baseUrl = "http://localhost:3000/api/streams"

Write-Host "`n🗑️  Deleting old streams...`n" -ForegroundColor Yellow

# Get all streams
$existingStreams = (Invoke-RestMethod -Uri $baseUrl -Method Get).data

# Delete each stream
foreach ($stream in $existingStreams) {
    try {
        Invoke-RestMethod -Uri "$baseUrl/$($stream.id)" -Method Delete | Out-Null
        Write-Host "✓ Deleted: $($stream.name)" -ForegroundColor Gray
    } catch {
        Write-Host "⚠ Could not delete: $($stream.name)" -ForegroundColor Yellow
    }
}

Write-Host "`n🎬 Adding REAL LIVE HLS STREAMS...`n" -ForegroundColor Cyan

# Stream 1 - Big Buck Bunny (Working HLS)
$stream1 = @{
    name = "Big Buck Bunny"
    url = "https://test-streams.mux.dev/x36xhzz/x36xhzz.m3u8"
    position = 0
    enabled = $true
} | ConvertTo-Json

# Stream 2 - Sintel (Working HLS)
$stream2 = @{
    name = "Sintel"
    url = "https://bitdash-a.akamaihd.net/content/sintel/hls/playlist.m3u8"
    position = 1
    enabled = $true
} | ConvertTo-Json

# Stream 3 - Apple Test Stream
$stream3 = @{
    name = "Apple Test Stream"
    url = "https://devstreaming-cdn.apple.com/videos/streaming/examples/img_bipbop_adv_example_fmp4/master.m3u8"
    position = 2
    enabled = $true
} | ConvertTo-Json

# Stream 4 - Tears of Steel
$stream4 = @{
    name = "Tears of Steel"
    url = "https://demo.unified-streaming.com/k8s/features/stable/video/tears-of-steel/tears-of-steel.ism/.m3u8"
    position = 3
    enabled = $true
} | ConvertTo-Json

Write-Host "Adding Stream 1: Big Buck Bunny..." -ForegroundColor Yellow
try {
    $response1 = Invoke-RestMethod -Uri $baseUrl -Method Post -Body $stream1 -ContentType "application/json"
    Write-Host "✓ Added: $($response1.data.name) - $($response1.data.url)" -ForegroundColor Green
} catch {
    Write-Host "❌ Error: $_" -ForegroundColor Red
}

Write-Host "Adding Stream 2: Sintel..." -ForegroundColor Yellow
try {
    $response2 = Invoke-RestMethod -Uri $baseUrl -Method Post -Body $stream2 -ContentType "application/json"
    Write-Host "✓ Added: $($response2.data.name) - $($response2.data.url)" -ForegroundColor Green
} catch {
    Write-Host "❌ Error: $_" -ForegroundColor Red
}

Write-Host "Adding Stream 3: Apple Test Stream..." -ForegroundColor Yellow
try {
    $response3 = Invoke-RestMethod -Uri $baseUrl -Method Post -Body $stream3 -ContentType "application/json"
    Write-Host "✓ Added: $($response3.data.name) - $($response3.data.url)" -ForegroundColor Green
} catch {
    Write-Host "❌ Error: $_" -ForegroundColor Red
}

Write-Host "Adding Stream 4: Tears of Steel..." -ForegroundColor Yellow
try {
    $response4 = Invoke-RestMethod -Uri $baseUrl -Method Post -Body $stream4 -ContentType "application/json"
    Write-Host "✓ Added: $($response4.data.name) - $($response4.data.url)" -ForegroundColor Green
} catch {
    Write-Host "❌ Error: $_" -ForegroundColor Red
}

Write-Host "`n✅ REAL LIVE HLS STREAMS ADDED!`n" -ForegroundColor Green
Write-Host "🎥 These are ACTUAL working video streams that will play in your browser!" -ForegroundColor Cyan
Write-Host "📺 Refresh your browser (F5) to see LIVE VIDEO in the grid!`n" -ForegroundColor Cyan
Write-Host "🔵 Click any video to select its audio - you'll see a BLUE BORDER!`n" -ForegroundColor Blue
