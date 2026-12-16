param([int]$Port = 8080)

$root = $PSScriptRoot
if (-not $root) { $root = Get-Location }
$customDataPath = [System.IO.Path]::Combine($root, "custom_products.json")

$listener = New-Object System.Net.Sockets.TcpListener([System.Net.IPAddress]::Any, $Port)
$listener.Start()
Write-Output "KalaSetu HTTP Server running on http://localhost:$Port/"

function Get-LanIp {
    try {
        $addrs = [System.Net.Dns]::GetHostAddresses([System.Net.Dns]::GetHostName()) |
            Where-Object { $_.AddressFamily -eq [System.Net.Sockets.AddressFamily]::InterNetwork -and -not [System.Net.IPAddress]::IsLoopback($_) }
        $preferred = $addrs | Where-Object { $_.ToString() -notmatch '^169\.254\.' } | Select-Object -First 1
        if ($preferred) { return $preferred.ToString() }
    } catch {}
    return "localhost"
}

function Send-JsonResponse($stream, $statusCode, $statusText, $jsonText) {
    $body = [System.Text.Encoding]::UTF8.GetBytes($jsonText)
    $header = "HTTP/1.1 $statusCode $statusText`r`n" +
              "Content-Type: application/json; charset=utf-8`r`n" +
              "Content-Length: $($body.Length)`r`n" +
              "Connection: close`r`n" +
              "Access-Control-Allow-Origin: *`r`n" +
              "Access-Control-Allow-Methods: GET, POST, PUT, OPTIONS`r`n" +
              "Access-Control-Allow-Headers: *`r`n`r`n"
    $hdrBytes = [System.Text.Encoding]::ASCII.GetBytes($header)
    $stream.Write($hdrBytes, 0, $hdrBytes.Length)
    $stream.Write($body, 0, $body.Length)
}

$mimeTypes = @{
    ".html" = "text/html; charset=utf-8"
    ".htm"  = "text/html; charset=utf-8"
    ".js"   = "application/javascript; charset=utf-8"
    ".css"  = "text/css; charset=utf-8"
    ".png"  = "image/png"
    ".jpg"  = "image/jpeg"
    ".jpeg" = "image/jpeg"
    ".svg"  = "image/svg+xml"
    ".ico"  = "image/x-icon"
    ".json" = "application/json; charset=utf-8"
}

while ($true) {
    try {
        $client = $listener.AcceptTcpClient()
        $stream = $client.GetStream()
        $reader = New-Object System.IO.StreamReader($stream, [System.Text.Encoding]::UTF8)

        $requestLine = $reader.ReadLine()
        if (-not $requestLine) {
            $client.Close()
            continue
        }

        $parts = $requestLine.Split(' ')
        if ($parts.Length -lt 2) {
            $client.Close()
            continue
        }

        $method = $parts[0]
        $rawPath = $parts[1]

        $contentLength = 0
        while (($line = $reader.ReadLine()) -ne $null -and ($line.Trim() -ne "")) {
            if ($line -match '^(?i)Content-Length:\s*(\d+)') {
                $contentLength = [int]$matches[1]
            }
        }

        $requestBody = ""
        if ($contentLength -gt 0) {
            $buffer = New-Object char[] $contentLength
            $totalRead = 0
            while ($totalRead -lt $contentLength) {
                $readNow = $reader.Read($buffer, $totalRead, $contentLength - $totalRead)
                if ($readNow -le 0) { break }
                $totalRead += $readNow
            }
            $requestBody = New-Object string($buffer, 0, $totalRead)
        }

        if ($method -eq "OPTIONS") {
            $corsHeader = "HTTP/1.1 204 No Content`r`nAccess-Control-Allow-Origin: *`r`nAccess-Control-Allow-Methods: GET, POST, PUT, OPTIONS`r`nAccess-Control-Allow-Headers: *`r`nContent-Length: 0`r`nConnection: close`r`n`r`n"
            $hdrBytes = [System.Text.Encoding]::ASCII.GetBytes($corsHeader)
            $stream.Write($hdrBytes, 0, $hdrBytes.Length)
            $stream.Flush()
            $client.Close()
            continue
        }

        $cleanPath = $rawPath.Split('?')[0].TrimStart('/')

        # API: Network Info (for smartphone LAN QR scanning)
        if ($cleanPath -eq "api/network-info" -and $method -eq "GET") {
            $lanIp = Get-LanIp
            $payload = @{ ip = $lanIp; port = $Port; lanUrl = "http://${lanIp}:${Port}" } | ConvertTo-Json -Compress
            Send-JsonResponse $stream 200 "OK" $payload
            $stream.Flush()
            $client.Close()
            continue
        }

        # API: Custom / Updated Products persistence for multi-device Craft Passport scans
        if ($cleanPath -eq "api/products") {
            if ($method -eq "GET") {
                if ([System.IO.File]::Exists($customDataPath)) {
                    $jsonText = [System.IO.File]::ReadAllText($customDataPath, [System.Text.Encoding]::UTF8)
                } else {
                    $jsonText = "[]"
                }
                Send-JsonResponse $stream 200 "OK" $jsonText
                $stream.Flush()
                $client.Close()
                continue
            }
            if ($method -eq "POST" -or $method -eq "PUT") {
                $existingList = @()
                if ([System.IO.File]::Exists($customDataPath)) {
                    try {
                        $parsed = [System.IO.File]::ReadAllText($customDataPath, [System.Text.Encoding]::UTF8) | ConvertFrom-Json
                        if ($parsed -is [System.Array]) { $existingList = @($parsed) }
                        elseif ($parsed) { $existingList = @($parsed) }
                    } catch { $existingList = @() }
                }

                try {
                    $incoming = $requestBody | ConvertFrom-Json
                    if ($incoming) {
                        $filtered = @($existingList | Where-Object { $_.id -ne $incoming.id })
                        $updated = @($incoming) + $filtered
                        $outJson = ConvertTo-Json -InputObject $updated -Depth 6
                        [System.IO.File]::WriteAllText($customDataPath, $outJson, [System.Text.Encoding]::UTF8)
                        Send-JsonResponse $stream 200 "OK" ($incoming | ConvertTo-Json -Depth 6 -Compress)
                    } else {
                        Send-JsonResponse $stream 400 "Bad Request" '{"error":"Invalid JSON"}'
                    }
                } catch {
                    Send-JsonResponse $stream 400 "Bad Request" '{"error":"Failed to parse product"}'
                }
                $stream.Flush()
                $client.Close()
                continue
            }
        }

        if ([string]::IsNullOrEmpty($cleanPath) -or $cleanPath -eq "/") {
            $cleanPath = "index.html"
        }
        $cleanPath = [System.Uri]::UnescapeDataString($cleanPath)

        $filePath = [System.IO.Path]::Combine($root, $cleanPath.Replace('/', [System.IO.Path]::DirectorySeparatorChar))

        if ([System.IO.File]::Exists($filePath)) {
            $ext = [System.IO.Path]::GetExtension($filePath).ToLower()
            $contentType = if ($mimeTypes.ContainsKey($ext)) { $mimeTypes[$ext] } else { "application/octet-stream" }
            $bytes = [System.IO.File]::ReadAllBytes($filePath)

            $header = "HTTP/1.1 200 OK`r`n" +
                      "Content-Type: $contentType`r`n" +
                      "Content-Length: $($bytes.Length)`r`n" +
                      "Connection: close`r`n" +
                      "Access-Control-Allow-Origin: *`r`n`r`n"
            $hdrBytes = [System.Text.Encoding]::ASCII.GetBytes($header)
            $stream.Write($hdrBytes, 0, $hdrBytes.Length)
            $stream.Write($bytes, 0, $bytes.Length)
        } else {
            $body = [System.Text.Encoding]::UTF8.GetBytes("404 Not Found")
            $header = "HTTP/1.1 404 Not Found`r`n" +
                      "Content-Type: text/plain`r`n" +
                      "Content-Length: $($body.Length)`r`n" +
                      "Connection: close`r`n`r`n"
            $hdrBytes = [System.Text.Encoding]::ASCII.GetBytes($header)
            $stream.Write($hdrBytes, 0, $hdrBytes.Length)
            $stream.Write($body, 0, $body.Length)
        }
        $stream.Flush()
        $client.Close()
    } catch {
        # ignore aborted connection
    }
}
