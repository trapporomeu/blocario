@echo off
cd /d "%~dp0"
start "Blocario - servidor" cmd /c ligar-servidor.bat
start "Blocario - ponte" cmd /c ligar-ponte.bat
echo Servidor e ponte abertos em duas janelas.
echo No jogo: Multiplayer ^> Add Server ^> endereco ws://localhost:8081
timeout /t 8
