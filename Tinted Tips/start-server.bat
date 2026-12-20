@echo off
echo ====================================================
echo  Starting Tinted Tipss Boutique Web Server...
echo ====================================================
start http://localhost:8000/
powershell -ExecutionPolicy Bypass -File "%~dp0server.ps1"
pause
