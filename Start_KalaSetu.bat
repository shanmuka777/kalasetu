@echo off
title KalaSetu - Digital Empowerment of Rural Artisans
cd /d "%~dp0"
echo ============================================================
echo   Starting KalaSetu Marketplace Server on http://localhost:8080
echo ============================================================
start "KalaSetu HTTP Server" powershell -NoExit -ExecutionPolicy Bypass -File "%~dp0server.ps1" -Port 8080
timeout /t 2 /nobreak >nul
start "" "http://localhost:8080"
