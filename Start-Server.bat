@echo off
echo ====================================================
echo Starting Fresh Mood Music Player Server...
echo Do not close this window while listening to music.
echo ====================================================
echo Opening your browser to http://localhost:8080
start http://localhost:8080
powershell -NoProfile -ExecutionPolicy Bypass -Command "$listener = New-Object System.Net.HttpListener; $listener.Prefixes.Add('http://localhost:8080/'); $listener.Start(); Write-Host 'Server running! Press Ctrl+C to stop.'; while ($listener.IsListening) { $context = $listener.GetContext(); $request = $context.Request; $response = $context.Response; $localPath = $request.Url.LocalPath; if ($localPath -eq '/') { $localPath = '/index.html' }; $filePath = Join-Path (Get-Location).Path $localPath; if (Test-Path $filePath) { $ext = [System.IO.Path]::GetExtension($filePath); $mime = 'application/octet-stream'; if ($ext -eq '.html') { $mime = 'text/html' } elseif ($ext -eq '.css') { $mime = 'text/css' } elseif ($ext -eq '.js') { $mime = 'application/javascript' } elseif ($ext -eq '.png') { $mime = 'image/png' }; $response.ContentType = $mime; $content = [System.IO.File]::ReadAllBytes($filePath); $response.ContentLength64 = $content.Length; $response.OutputStream.Write($content, 0, $content.Length); } else { $response.StatusCode = 404; }; $response.Close(); }"
