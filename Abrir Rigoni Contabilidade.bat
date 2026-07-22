@echo off
title Rigoni Contabilidade
color 09

echo.
echo  ============================================
echo     RIGONI CONTABILIDADE - Iniciando...
echo  ============================================
echo.

cd /d "%~dp0"

echo  [1/2] Iniciando servidor Next.js...
start /B npm run dev > nextjs_output.log 2>&1

echo  [2/2] Aguardando servidor ficar pronto...
timeout /t 8 /nobreak > nul

echo.
echo  Abrindo navegador...
start http://localhost:3000

echo.
echo  ============================================
echo     Site rodando em: http://localhost:3000
echo.
echo     Pressione qualquer tecla para parar
echo  ============================================
echo.

pause > nul

echo.
echo  Parando servidor...
taskkill /f /im node.exe > nul 2>&1
echo  Servidor encerrado.
timeout /t 2 /nobreak > nul
