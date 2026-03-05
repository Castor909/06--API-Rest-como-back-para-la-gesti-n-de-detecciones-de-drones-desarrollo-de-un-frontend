# Drone Detection System - Frontend

Angular frontend application for visualizing and managing drone detections.

## Features

- **Dashboard**: Real-time statistics and latest detections
- **Detections List**: Browse all detections with pagination and filters
- **Add Detection**: Manually record new drone detections
- **Manufacturers Database**: View all known drone manufacturers and their OUIs

## Prerequisites

- Node.js 18+ and npm
- Angular CLI 17+

## Installation

```bash
# Install dependencies
npm install

# Install Angular CLI globally (if not already installed)
npm install -g @angular/cli
```

## Development

Start the development server:

```bash
npm start
# or
ng serve
```

Navigate to `http://localhost:4200/`. The application will automatically reload when you change any source files.

## Build

Build the project for production:

```bash
npm run build
# or
ng build
```

The build artifacts will be stored in the `dist/` directory.

## Project Structure

```
frontend/
├── src/
│   ├── app/
│   │   ├── components/         # Angular components
│   │   │   ├── dashboard/      # Dashboard with stats
│   │   │   ├── detections-list/# List all detections
│   │   │   ├── add-detection/  # Form to add detection
│   │   │   └── manufacturers/  # Manufacturers list
│   │   ├── models/             # TypeScript interfaces
│   │   ├── services/           # API services
│   │   ├── app.component.ts    # Root component
│   │   └── app.routes.ts       # Routing configuration
│   ├── styles.css              # Global styles
│   ├── index.html              # Main HTML file
│   └── main.ts                 # Application bootstrap
├── angular.json                # Angular configuration
├── package.json                # Dependencies
└── tsconfig.json               # TypeScript configuration
```

## API Integration

The frontend connects to the backend API at `http://localhost:8080/api/v1`.

Make sure the backend server is running before starting the frontend.

### Endpoints Used

- `GET /api/v1/stats` - Dashboard statistics
- `GET /api/v1/detections/latest` - Latest 5 detections
- `GET /api/v1/detections` - All detections (with pagination)
- `POST /api/v1/detections` - Create new detection
- `GET /api/v1/manufacturers` - All manufacturers

## Technologies

- **Angular 17**: Modern web framework
- **TypeScript**: Type-safe JavaScript
- **RxJS**: Reactive programming
- **CSS3**: Modern styling with gradients and animations
- **Standalone Components**: Latest Angular architecture

## Features Highlights

### Dashboard
- Real-time statistics cards
- Latest 5 detections table
- Signal strength indicators
- Responsive design

### Detections List
- Pagination support
- Filter by manufacturer
- Filter by location
- Signal strength badges

### Add Detection
- MAC address validation and auto-formatting
- RSSI range validation
- Real-time form validation
- Success/error notifications

### Manufacturers
- Search functionality
- OUI information display
- Educational information about OUI

## Development Notes

This project uses Angular Standalone Components (no NgModule) with modern Angular practices:
- Signal-based reactivity (where applicable)
- Standalone components
- Function-based routing
- HttpClient for API calls

## License

Educational project - Desarrollo en Entorno Cliente - 2º Grado en Ingeniería Informática
