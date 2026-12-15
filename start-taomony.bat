@echo off
chcp 65001 >nul

rem ============================================================
rem  Taomony one-click launcher — Vite dev server + ngrok tunnel
rem  %~dp0 = this file's own folder (the project root), so the
rem  script works no matter where the project lives.
rem ============================================================

cd /d "%~dp0"

echo [1/2] Starting Vite dev server ...
start "Taomony Dev Server - do not close" cmd /k "npm run dev"

rem Give Vite a few seconds to bind port 5173 before ngrok dials it.
timeout /t 4 /nobreak >nul

echo [2/2] Starting ngrok tunnel ...
start "Taomony ngrok - do not close" cmd /k "D:\Developer\ngrok.exe http 5173 --url https://grandma-sharpie-stifle.ngrok-free.dev"

echo.
echo ============================================================
echo  已打开两个独立窗口，两个都不要关闭：
echo    - Taomony Dev Server - do not close   (npm run dev)
echo    - Taomony ngrok - do not close
echo.
echo  公网地址：https://grandma-sharpie-stifle.ngrok-free.dev
echo.
echo  注意：关掉 ngrok 窗口后，Muse 就看不到页面了。
echo ============================================================
echo.
echo 按任意键关闭本启动器窗口（两个子窗口不受影响）...
pause >nul
