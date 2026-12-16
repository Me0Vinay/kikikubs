@echo off
title KikiKubs Local Website Preview
cd /d "%~dp0"
echo Starting your KikiKubs website...
echo Once ready, visit http://127.0.0.1:4173/ in your browser.
echo.
node "%~dp0preview-server.cjs"
pause
