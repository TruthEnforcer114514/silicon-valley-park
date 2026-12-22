@echo off
setlocal
pushd "%~dp0" || exit /b 1
where node.exe >nul 2>&1
if errorlevel 1 (
  echo Install Node.js and try again.
  popd
  pause
  exit /b 1
)
node.exe "tools\frames.mjs"
set "result=%errorlevel%"
popd
if "%result%"=="0" (
  echo Done. Open the HTML file in the dist folder.
) else (
  echo See the error above.
  pause
)
exit /b %result%
