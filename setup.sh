#!/usr/bin/env bash
# ============================================================
#  AfriPath — First-Time Setup (Mac / Linux)
#  Run with:  bash setup.sh
# ============================================================
set -e

GREEN='\033[0;32m'
YELLOW='\033[1;33m'
RED='\033[0;31m'
BOLD='\033[1m'
NC='\033[0m'

ok()   { echo -e "  ${GREEN}OK${NC}  $1"; }
warn() { echo -e "  ${YELLOW}WARN${NC} $1"; }
die()  { echo -e "\n  ${RED}ERROR${NC}: $1\n"; exit 1; }

echo ""
echo -e "${BOLD}  ============================================================"
echo    "   AfriPath  |  Scholarship & Mentorship Platform"
echo    "   First-Time Setup Script"
echo -e "  ============================================================${NC}"
echo ""
echo "  This will install everything and launch the app."
echo "  First run takes about 2-3 minutes."
echo ""
read -rp "  Press Enter to continue..."

# ── Step 1: Node.js ──────────────────────────────────────────────
echo ""
echo "  [1/6] Checking Node.js..."
command -v node >/dev/null 2>&1 || die "Node.js is not installed.\n  Install from https://nodejs.org (LTS version)."
ok "Node.js $(node --version)"

# ── Step 2: .env ─────────────────────────────────────────────────
echo ""
echo "  [2/6] Setting up environment file..."
if [ ! -f .env ]; then
    cp .env.example .env
    ok ".env created from .env.example"
    echo ""
    echo "  ┌──────────────────────────────────────────────────────┐"
    echo "  │  OPTIONAL: Edit .env to add your email credentials  │"
    echo "  │  (SMTP_USER / SMTP_PASS). Leave blank to skip email.│"
    echo "  └──────────────────────────────────────────────────────┘"
    echo ""
    sleep 3
else
    ok ".env already exists — keeping your settings."
fi

# ── Step 3: Docker ───────────────────────────────────────────────
echo ""
echo "  [3/6] Checking Docker..."
command -v docker >/dev/null 2>&1 || {
    echo ""
    die "Docker is not installed.\n\
  Install Docker Desktop from https://docker.com/products/docker-desktop\n\n\
  Alternative (no Docker): Use a free Neon cloud database.\n\
    1. Go to https://neon.tech — create a free account\n\
    2. Create a project and copy the connection string\n\
    3. Paste it as DATABASE_URL in .env\n\
    4. Re-run this script"
}
ok "Docker found."

# Ensure Docker daemon is running
if ! docker ps >/dev/null 2>&1; then
    echo "  --  Docker daemon not running. Attempting to start..."
    if [[ "$OSTYPE" == "darwin"* ]]; then
        open -a Docker
    else
        sudo systemctl start docker 2>/dev/null || true
    fi
    echo "  --  Waiting for Docker to be ready (up to 90s)..."
    _waited=0
    until docker ps >/dev/null 2>&1; do
        sleep 5; _waited=$((_waited+5))
        echo "      ...${_waited}s"
        [ $_waited -ge 90 ] && die "Docker did not start.\n  Open Docker Desktop manually, wait for it to say 'Running', then re-run."
    done
fi
ok "Docker engine is running."

# ── Step 4: PostgreSQL ───────────────────────────────────────────
echo ""
echo "  [4/6] Starting PostgreSQL..."
docker compose up -d
echo "  --  Waiting for PostgreSQL to accept connections..."
_pgwait=0
until docker exec afripath_db pg_isready -U afripath -q >/dev/null 2>&1; do
    sleep 3; _pgwait=$((_pgwait+3))
    [ $_pgwait -ge 40 ] && die "PostgreSQL didn't start in time."
done
ok "PostgreSQL is ready on port 5433."

# ── Step 5: Dependencies ─────────────────────────────────────────
echo ""
echo "  [5/6] Installing Node dependencies (1-2 minutes)..."
npm run install-all
ok "All dependencies installed."

# ── Step 6: Seed ─────────────────────────────────────────────────
echo ""
echo "  [6/6] Seeding the database..."
npm run seed || warn "Seed reported an error (probably already ran — continuing)."
ok "Database is ready."

# ── Done ─────────────────────────────────────────────────────────
echo ""
echo -e "${BOLD}  ============================================================"
echo    "   Setup complete!"
echo    "  ============================================================${NC}"
echo ""
echo    "   Public site   ->  http://localhost:3000"
echo    "   Admin portal  ->  http://localhost:3000/login"
echo ""
echo    "   Admin email   :  admin@afripath.net"
echo    "   Admin password:  Change_me_2026!"
echo ""
echo    "   Change your password after first login!"
echo ""
echo -e "${BOLD}  ============================================================"
echo    "   Starting AfriPath... (Ctrl+C to stop)"
echo -e "  ============================================================${NC}"
echo ""
sleep 3
npm run dev
