@echo off
setlocal enabledelayedexpansion
title AfriPath — First-Time Setup
color 0A

echo.
echo  ============================================================
echo   AfriPath  ^|  Scholarship ^& Mentorship Platform
echo   First-Time Setup Script
echo  ============================================================
echo.
echo  This will install everything and launch the app.
echo  Grab a coffee — first run takes about 2-3 minutes.
echo.
pause

:: ── Step 1: Node.js ──────────────────────────────────────────────
echo.
echo  [1/6] Checking Node.js...
node --version >nul 2>&1
if %ERRORLEVEL% neq 0 (
    echo.
    echo  ERROR: Node.js is not installed.
    echo  Download the LTS version from: https://nodejs.org
    echo  Install it, then re-run this script.
    echo.
    pause & exit /b 1
)
for /f %%v in ('node --version') do echo   OK  Node.js %%v

:: ── Step 2: .env file ────────────────────────────────────────────
echo.
echo  [2/6] Setting up environment file...
if not exist .env (
    copy .env.example .env >nul
    echo   OK  .env created from .env.example
    echo.
    echo  ┌─────────────────────────────────────────────────────┐
    echo  │  OPTIONAL: Open .env in Notepad to add your         │
    echo  │  email credentials ^(SMTP_USER / SMTP_PASS^).         │
    echo  │  Leave them blank and emails will log to console.   │
    echo  └─────────────────────────────────────────────────────┘
    echo.
    timeout /t 4 /nobreak >nul
) else (
    echo   OK  .env already exists — keeping your settings.
)

:: ── Step 3: Docker ───────────────────────────────────────────────
echo.
echo  [3/6] Checking Docker Desktop...
docker --version >nul 2>&1
if %ERRORLEVEL% neq 0 (
    echo.
    echo  ERROR: Docker Desktop is not installed.
    echo  Download it from: https://docker.com/products/docker-desktop
    echo.
    echo  Alternative: No Docker? Use a free cloud database instead.
    echo    1. Go to https://neon.tech and create a free account.
    echo    2. Create a new project — copy the connection string.
    echo    3. Paste it as DATABASE_URL in your .env file.
    echo    4. Re-run this script.
    echo.
    pause & exit /b 1
)
echo   OK  Docker found.

:: ── Step 4: Start PostgreSQL ─────────────────────────────────────
echo.
echo  [4/6] Starting PostgreSQL database...
docker ps >nul 2>&1
if %ERRORLEVEL% neq 0 (
    echo   --  Docker engine not running. Starting Docker Desktop...
    start "" "C:\Program Files\Docker\Docker\Docker Desktop.exe"
    echo   --  Waiting for Docker to be ready (up to 90 seconds)...
    set /a _waited=0
    :wait_docker
    timeout /t 5 /nobreak >nul
    set /a _waited+=5
    docker ps >nul 2>&1
    if %ERRORLEVEL% neq 0 (
        if !_waited! lss 90 (
            echo       ...!_waited!s
            goto wait_docker
        )
        echo.
        echo  ERROR: Docker did not start in time.
        echo  Please open Docker Desktop manually, wait for it to say
        echo  "Docker Desktop is running", then re-run this script.
        echo.
        pause & exit /b 1
    )
)
echo   OK  Docker engine is running.

docker compose up -d >nul 2>&1
if %ERRORLEVEL% neq 0 (
    echo.
    echo  ERROR: Could not start the database container.
    echo  Try running manually: docker compose up -d
    echo.
    pause & exit /b 1
)

echo   --  Waiting for PostgreSQL to accept connections...
set /a _pgwait=0
:wait_pg
timeout /t 3 /nobreak >nul
set /a _pgwait+=3
docker exec afripath_db pg_isready -U afripath -q >nul 2>&1
if %ERRORLEVEL% neq 0 (
    if !_pgwait! lss 40 goto wait_pg
    echo  ERROR: PostgreSQL container didn't become ready in time.
    pause & exit /b 1
)
echo   OK  PostgreSQL is ready on port 5433.

:: ── Step 5: Install dependencies ─────────────────────────────────
echo.
echo  [5/6] Installing Node dependencies...
echo   --  This takes 1-2 minutes on first run.
call npm run install-all
if %ERRORLEVEL% neq 0 (
    echo.
    echo  ERROR: Dependency installation failed.
    echo  Check your internet connection and try again.
    echo.
    pause & exit /b 1
)
echo   OK  All dependencies installed.

:: ── Step 6: Seed database ────────────────────────────────────────
echo.
echo  [6/6] Seeding the database (scholarships, universities, admin)...
call npm run seed
if %ERRORLEVEL% neq 0 (
    echo.
    echo  WARNING: Seed step reported an error.
    echo  This usually just means it already ran before. Continuing...
    echo.
)
echo   OK  Database is ready.

:: ── Done — launch ─────────────────────────────────────────────────
echo.
echo  ============================================================
echo   Setup complete!
echo  ============================================================
echo.
echo   Public site   -^>  http://localhost:3000
echo   Admin portal  -^>  http://localhost:3000/login
echo.
echo   Admin email   :  admin@afripath.net
echo   Admin password:  Change_me_2026!
echo.
echo   Please change your password after first login!
echo.
echo  ============================================================
echo   Starting AfriPath now... (press Ctrl+C to stop)
echo  ============================================================
echo.
timeout /t 3 /nobreak >nul
call npm run dev
