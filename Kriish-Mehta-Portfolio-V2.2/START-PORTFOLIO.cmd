@echo off
cd /d "%~dp0"
where npm >nul 2>nul
if errorlevel 1 (
  echo Install Node.js LTS from https://nodejs.org first.
  pause
  exit /b 1
)
if not exist package.json (
  echo Extract the entire ZIP before running this file.
  pause
  exit /b 1
)
if not exist "node_modules\.bin\next.cmd" (
  echo Installing dependencies...
  call npm install
  if errorlevel 1 (
    echo Installation failed. Copy the error message.
    pause
    exit /b 1
  )
)
echo Open http://localhost:3000 after Next.js says Ready.
call npm run dev
pause
