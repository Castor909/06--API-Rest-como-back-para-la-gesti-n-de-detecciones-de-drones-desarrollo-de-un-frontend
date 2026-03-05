# Quick Start Guide

Get the Drone Detection System up and running in minutes!

## 🚀 Automatic Startup (Recommended)

### Option 1: Using the startup script

```bash
# Make scripts executable
chmod +x start.sh stop.sh test-api.sh

# Start both servers
./start.sh

# Wait for servers to start, then open:
# http://localhost:4200
```

To stop:
```bash
./stop.sh
```

## 📋 Manual Startup

### Terminal 1: Backend

```bash
cd backend
composer install                    # First time only
touch writable/database.sqlite      # First time only
chmod 664 writable/database.sqlite  # First time only
php spark migrate --all             # First time only
php spark db:seed ManufacturerSeeder # First time only
php spark serve
```

### Terminal 2: Frontend

```bash
cd frontend
npm install           # First time only
npm start
```

## 🧪 Test the API

```bash
# Test all endpoints
./test-api.sh

# Or manually test
curl http://localhost:8080/api/v1/stats
```

## 📸 Create Screenshots

Follow the instructions in SCREENSHOTS.md to create documentation images.

## ⚡ Development Workflow

1. Start servers: `./start.sh`
2. Open frontend: http://localhost:4200
3. Make changes to code
4. Frontend auto-reloads
5. For backend changes, restart: `cd backend && php spark serve`
6. Stop servers: `./stop.sh`

## 🔧 Troubleshooting

### Backend won't start
- Check PHP version: `php -v` (need 8.1+)
- Check if port 8080 is free: `lsof -i :8080`
- Check logs: `tail -f backend.log`

### Frontend won't start
- Check Node version: `node -v` (need 18+)
- Check if port 4200 is free: `lsof -i :4200`
- Clear cache: `rm -rf frontend/.angular`
- Reinstall: `cd frontend && rm -rf node_modules && npm install`

### CORS errors
- Make sure backend is running
- Check backend/app/Config/Cors.php includes http://localhost:4200
- Check backend/app/Config/Filters.php has 'cors' in globals.before

### Database errors
- Delete and recreate: 
  ```bash
  cd backend
  rm writable/database.sqlite
  touch writable/database.sqlite
  chmod 664 writable/database.sqlite
  php spark migrate --all
  php spark db:seed ManufacturerSeeder
  ```

## 📚 Next Steps

- Read [README.md](README.md) for full documentation
- Check [SCREENSHOTS.md](SCREENSHOTS.md) for screenshot guide
- Explore frontend code in `frontend/src/app/`
- Explore backend code in `backend/app/`

## 🎯 Project Structure Quick Reference

```
project/
├── backend/          # PHP CodeIgniter 4 API
├── frontend/         # Angular 17 App
├── start.sh          # Start both servers
├── stop.sh           # Stop both servers
├── test-api.sh       # Test API endpoints
└── README.md         # Full documentation
```

Happy coding! 🚁
