@echo off
title Blocario - servidor Minecraft 26.3
cd /d "%~dp0"
echo Ligando o servidor Minecraft (feche esta janela ou digite "stop" para desligar)...
"%~dp0java\bin\java.exe" -Xms1G -Xmx3G -XX:+UseG1GC -XX:+UseCompactObjectHeaders -XX:+DisableExplicitGC -jar paper.jar --nogui
pause
