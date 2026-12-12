@echo off
title Blocario - ponte WebSocket
cd /d "%~dp0"
rem Para aceitar so o seu site, descomente e ajuste a linha abaixo:
rem set ORIGENS=https://seu-dominio.com,http://localhost:8417
node ponte.mjs
pause
