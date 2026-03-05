# 🚁 Drone Detection System

Complete full-stack application for detecting and managing Wi-Fi drone detections.

## Project Overview

This project consists of two main parts:

1. **Backend**: REST API built with CodeIgniter 4 and SQLite
2. **Frontend**: Angular 17 dashboard for visualization and management

## 📋 Table of Contents

- [Features](#features)
- [Architecture](#architecture)
- [Installation](#installation)
- [Running the Project](#running-the-project)
- [API Documentation](#api-documentation)
- [Screenshots](#screenshots)
- [Technologies Used](#technologies-used)
- [Project Structure](#project-structure)
- [License](#license)

## ✨ Features

### Backend Features
- RESTful API with CRUD operations
- Automatic drone manufacturer identification via OUI
- SQLite database with migrations and seeders
- Pagination support
- Filtering capabilities
- CORS enabled for frontend integration
- Statistics endpoint for dashboard

### Frontend Features
- Interactive dashboard with real-time statistics
- Browse all detections with pagination
- Filter by manufacturer and location
- Add new detections manually
- Manufacturer database viewer
- Responsive design
- Signal strength indicators
- Modern UI with gradients and animations

## 🏗️ Architecture

```
┌─────────────────┐         HTTP         ┌─────────────────┐
│                 │  ←────────────────→  │                 │
│  Angular        │    REST API calls    │  CodeIgniter 4  │
│  Frontend       │   (localhost:4200)   │  Backend API    │
│  (Port 4200)    │                      │  (Port 8080)    │
│                 │                      │                 │
└─────────────────┘                      └────────┬────────┘
                                                   │
                                                   ▼
                                         ┌─────────────────┐
                                         │  SQLite         │
                                         │  Database       │
                                         └─────────────────┘
```

## 📦 Installation

### Prerequisites

- **PHP 8.1+** with extensions: `intl`, `mbstring`, `sqlite3`
- **Composer** (PHP package manager)
- **Node.js 18+** and npm
- **Angular CLI 17+**

### Backend Setup

```bash
# Navigate to backend directory
cd backend

# Install PHP dependencies
composer install

# Configure environment
cp env .env
# Edit .env file with your database path (see backend/README.md)

# Create database file
touch writable/database.sqlite
chmod 664 writable/database.sqlite

# Run migrations
php spark migrate --all

# Seed manufacturers data
php spark db:seed ManufacturerSeeder

# Start the development server
php spark serve
```

Backend will be available at: `http://localhost:8080`

### Frontend Setup

```bash
# Navigate to frontend directory
cd frontend

# Install Node.js dependencies
npm install

# Install Angular CLI globally (if not installed)
npm install -g @angular/cli

# Start development server
npm start
```

Frontend will be available at: `http://localhost:4200`

## 🚀 Running the Project

### Starting Both Servers

**Terminal 1 - Backend:**
```bash
cd backend
php spark serve
```

**Terminal 2 - Frontend:**
```bash
cd frontend
npm start
```

Then open your browser and navigate to:
- Frontend: http://localhost:4200
- Backend API: http://localhost:8080/api/v1

## 📚 API Documentation

### Base URL
```
http://localhost:8080/api/v1
```

### Endpoints

#### 1. Get Statistics
```http
GET /stats
```

**Response:**
```json
{
  "status": 200,
  "data": {
    "total_detections": 1138,
    "known_drones_count": 820,
    "unknown_devices_count": 318,
    "top_manufacturer": "DJI Technology Co., Ltd."
  }
}
```

#### 2. Get Latest Detections
```http
GET /detections/latest
```

**Response:** Array of 5 most recent detections

#### 3. Get All Detections (Paginated)
```http
GET /detections?page=1&limit=20&manufacturer_id=1&location=Building A
```

**Query Parameters:**
- `page` (optional): Page number (default: 1)
- `limit` (optional): Items per page (default: 20, max: 100)
- `manufacturer_id` (optional): Filter by manufacturer ID
- `location` (optional): Filter by sensor location

**Response:**
```json
{
  "status": 200,
  "data": [...],
  "pagination": {
    "current_page": 1,
    "per_page": 20,
    "total": 100,
    "total_pages": 5
  }
}
```

#### 4. Create Detection
```http
POST /detections
Content-Type: application/json
```

**Request Body:**
```json
{
  "mac": "60:60:1F:AA:BB:CC",
  "rssi": -50,
  "sensor_location": "Building A - Floor 3",
  "timestamp": "2024-01-15T10:30:00Z"
}
```

**Response:**
```json
{
  "status": 201,
  "message": "Detección registrada correctamente.",
  "data": {
    "id": 1,
    "mac_address": "60:60:1F:AA:BB:CC",
    "manufacturer_id": 1,
    "manufacturer_name": "DJI Technology Co., Ltd.",
    "rssi": -50,
    "sensor_location": "Building A - Floor 3",
    "detected_at": "2024-01-15 10:30:00",
    "created_at": "2024-01-15 10:30:05"
  }
}
```

#### 5. Get Manufacturers
```http
GET /manufacturers
```

**Response:**
```json
{
  "status": 200,
  "data": [
    {
      "id": 1,
      "oui": "60:60:1F",
      "name": "DJI Technology Co., Ltd.",
      "created_at": "2024-01-15 10:00:00",
      "updated_at": "2024-01-15 10:00:00"
    }
  ]
}
```

### Testing with Postman

Import the Postman collection:
```bash
backend/Drone_Detection_API.postman_collection.json
```

## 📸 Screenshots

### Dashboard
![Dashboard Screenshot](screenshots/dashboard.png)
*Real-time statistics and latest detections*

### Detections List
![Detections List Screenshot](screenshots/detections-list.png)
*Paginated list with filtering options*

### Add Detection
![Add Detection Screenshot](screenshots/add-detection.png)
*Form to manually add new detections*

### Manufacturers
![Manufacturers Screenshot](screenshots/manufacturers.png)
*Database of known drone manufacturers*

> **Note**: Screenshots will be added after running the application locally and capturing the UI.

## 🛠️ Technologies Used

### Backend
- **CodeIgniter 4.6**: PHP framework
- **SQLite3**: Lightweight database
- **PHP 8.1+**: Server-side language
- **Composer**: Dependency management

### Frontend
- **Angular 17**: Web framework
- **TypeScript 5.2**: Programming language
- **RxJS**: Reactive programming
- **CSS3**: Styling with animations
- **Standalone Components**: Modern Angular architecture

## 📁 Project Structure

```
drone-detection-system/
├── backend/                          # CodeIgniter 4 API
│   ├── app/
│   │   ├── Config/                   # Configuration files
│   │   ├── Controllers/              # API Controllers
│   │   ├── Database/
│   │   │   ├── Migrations/          # Database migrations
│   │   │   └── Seeds/               # Database seeders
│   │   └── Models/                   # Data models
│   ├── public/                       # Public web directory
│   ├── writable/
│   │   └── database.sqlite          # SQLite database
│   ├── .env                         # Environment configuration
│   ├── composer.json                # PHP dependencies
│   └── README.md                    # Backend documentation
│
├── frontend/                         # Angular application
│   ├── src/
│   │   ├── app/
│   │   │   ├── components/          # Angular components
│   │   │   │   ├── dashboard/
│   │   │   │   ├── detections-list/
│   │   │   │   ├── add-detection/
│   │   │   │   └── manufacturers/
│   │   │   ├── models/              # TypeScript interfaces
│   │   │   ├── services/            # API services
│   │   │   ├── app.component.ts     # Root component
│   │   │   └── app.routes.ts        # Routes configuration
│   │   ├── styles.css               # Global styles
│   │   └── index.html               # Main HTML
│   ├── angular.json                 # Angular configuration
│   ├── package.json                 # Node dependencies
│   └── README.md                    # Frontend documentation
│
├── screenshots/                      # Application screenshots
├── TASK.md                          # Original project requirements
└── README.md                        # This file
```

## 🔧 Development Commands

### Backend Commands
```bash
# Run migrations
php spark migrate --all

# Rollback migrations
php spark migrate:rollback

# Run seeders
php spark db:seed ManufacturerSeeder

# Start server
php spark serve

# View available routes
php spark routes
```

### Frontend Commands
```bash
# Start dev server
npm start

# Build for production
npm run build

# Run tests
npm test

# Generate component
ng generate component components/my-component
```

## 🧪 Testing

### Backend Testing
```bash
cd backend
./vendor/bin/phpunit
```

### Frontend Testing
```bash
cd frontend
npm test
```

### Manual Testing
1. Start both servers (backend and frontend)
2. Open browser to http://localhost:4200
3. Navigate through different sections
4. Test adding a new detection
5. Verify data appears in detections list

## 🐛 Common Issues and Solutions

### Backend Issues

**Problem**: "Could not open input file: spark"
```bash
# Solution: Make sure you're in the backend directory
cd backend
php spark serve
```

**Problem**: Database errors
```bash
# Solution: Recreate database
rm writable/database.sqlite
touch writable/database.sqlite
chmod 664 writable/database.sqlite
php spark migrate --all
php spark db:seed ManufacturerSeeder
```

### Frontend Issues

**Problem**: CORS errors
```bash
# Solution: Ensure backend has CORS enabled (already configured)
# Check backend/.env has correct configuration
```

**Problem**: API connection refused
```bash
# Solution: Make sure backend is running on port 8080
# Check http://localhost:8080/api/v1/stats in browser
```

## 📝 Database Schema

### manufacturers
| Column     | Type         | Description              |
|------------|--------------|--------------------------|
| id         | INTEGER (PK) | Unique identifier        |
| oui        | VARCHAR(8)   | OUI (first 3 MAC bytes)  |
| name       | VARCHAR(255) | Manufacturer name        |
| created_at | DATETIME     | Creation timestamp       |
| updated_at | DATETIME     | Update timestamp         |

### detections
| Column           | Type         | Description              |
|------------------|--------------|--------------------------|
| id               | INTEGER (PK) | Unique identifier        |
| mac_address      | VARCHAR(17)  | Full MAC address         |
| manufacturer_id  | INTEGER (FK) | Reference to manufacturer|
| rssi             | INTEGER      | Signal strength (dBm)    |
| sensor_location  | VARCHAR(255) | Sensor location          |
| detected_at      | DATETIME     | Detection timestamp      |
| created_at       | DATETIME     | Creation timestamp       |

## 🤝 Contributing

This is an educational project. Contributions are welcome:

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## 📄 License

Educational project - Desarrollo en Entorno Servidor y Cliente  
2º Grado en Ingeniería Informática

## 👥 Authors

- Student project for academic purposes
- Based on the article: [Detección de Drones Wi-Fi](https://medium.com/@noko_kelevra/detecci%C3%B3n-de-drones-wi-fi-64b9cbdef2a6)

## 🙏 Acknowledgments

- CodeIgniter framework documentation
- Angular documentation
- Original drone detection research article
- Instructor guidance and support

---

**Note**: This project is for educational purposes. Ensure you comply with local regulations regarding Wi-Fi monitoring and drone detection.
