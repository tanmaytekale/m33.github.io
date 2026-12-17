@echo off
title m33 site
cd /d "%~dp0"
where node >nul 2>nul
if %errorlevel%==0 (
  start "" http://localhost:4173
  node tools\serve.mjs
) else (
  echo node is not installed, so the events list will not refresh. install it from https://nodejs.org and run this again.
  cd dist
  start "" http://localhost:4173
  where py >nul 2>nul && (py -m http.server 4173) || (python -m http.server 4173)
)
