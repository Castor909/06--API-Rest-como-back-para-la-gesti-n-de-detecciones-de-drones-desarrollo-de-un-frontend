# 📸 Screenshot Instructions

Follow these steps to capture screenshots of the application for the final submission.

## Prerequisites

- Both backend and frontend servers should be running
- Some test data should be in the database

## Add Test Data

Before taking screenshots, add some test detections using the form or API:

### Using the Web Interface

1. Go to http://localhost:4200/add-detection
2. Add several test detections with different MAC addresses:
   - `60:60:1F:12:34:56` (DJI drone)
   - `90:03:B7:AA:BB:CC` (Parrot drone)
   - `AA:BB:CC:DD:EE:FF` (Unknown device)
   - `C4:13:0C:11:22:33` (Yuneec drone)

Use varied RSSI values (-30 to -90) and different locations.

### Using curl (Alternative)

```bash
# Add detection 1 - DJI drone
curl -X POST http://localhost:8080/api/v1/detections \
  -H "Content-Type: application/json" \
  -d '{
    "mac": "60:60:1F:12:34:56",
    "rssi": -45,
    "sensor_location": "Building A - Roof",
    "timestamp": "2024-03-05T10:00:00Z"
  }'

# Add detection 2 - Parrot drone
curl -X POST http://localhost:8080/api/v1/detections \
  -H "Content-Type: application/json" \
  -d '{
    "mac": "90:03:B7:AA:BB:CC",
    "rssi": -62,
    "sensor_location": "Building B - Floor 3",
    "timestamp": "2024-03-05T10:15:00Z"
  }'

# Add detection 3 - Unknown device
curl -X POST http://localhost:8080/api/v1/detections \
  -H "Content-Type: application/json" \
  -d '{
    "mac": "AA:BB:CC:DD:EE:FF",
    "rssi": -78,
    "sensor_location": "Parking Lot",
    "timestamp": "2024-03-05T10:30:00Z"
  }'
```

## Screenshot Checklist

Create a `screenshots/` directory in the project root:

```bash
mkdir -p screenshots
```

### 1. Dashboard Screenshot

**File**: `screenshots/01-dashboard.png`

- Navigate to http://localhost:4200/
- Ensure statistics are visible
- Latest detections table should show data
- Capture full page
- **Resolution**: 1920x1080 or higher

### 2. Detections List Screenshot

**File**: `screenshots/02-detections-list.png`

- Navigate to http://localhost:4200/detections
- Show the full table with multiple detections
- Ensure pagination is visible
- Capture full page

### 3. Detections List with Filters Screenshot

**File**: `screenshots/03-detections-filters.png`

- Still on /detections page
- Apply a filter (select a manufacturer)
- Show filtered results
- Capture full page

### 4. Add Detection Form Screenshot

**File**: `screenshots/04-add-detection-form.png`

- Navigate to http://localhost:4200/add-detection
- Fill in the form (don't submit yet)
- Show validation working
- Capture full page

### 5. Add Detection Success Screenshot

**File**: `screenshots/05-add-detection-success.png`

- Still on add detection form
- Submit the form
- Capture the success message
- Quick screenshot before redirect

### 6. Manufacturers List Screenshot

**File**: `screenshots/06-manufacturers-list.png`

- Navigate to http://localhost:4200/manufacturers
- Show full manufacturers table
- Capture full page

### 7. Manufacturers Search Screenshot

**File**: `screenshots/07-manufacturers-search.png`

- Still on manufacturers page
- Use search to filter (e.g., search "DJI")
- Show filtered results
- Capture full page

### 8. Backend API Response Screenshot

**File**: `screenshots/08-backend-api.png`

- Open browser to http://localhost:8080/api/v1/stats
- Show raw JSON response
- Or use Postman and capture the response

### 9. Backend Running in Terminal

**File**: `screenshots/09-backend-terminal.png`

- Capture terminal showing `php spark serve` running
- Should show "CodeIgniter development server started"

### 10. Frontend Running in Terminal

**File**: `screenshots/10-frontend-terminal.png`

- Capture terminal showing `npm start` running
- Should show Angular compilation success

## Screenshot Tool Recommendations

### Linux (Ubuntu/Debian)
```bash
# Install Flameshot (recommended)
sudo apt install flameshot
flameshot gui

# Or use GNOME Screenshot
gnome-screenshot -a
```

### Using Browser DevTools
1. Open DevTools (F12)
2. Press Ctrl+Shift+P (or Cmd+Shift+P on Mac)
3. Type "screenshot"
4. Select "Capture full size screenshot"

## Post-Screenshot Tasks

1. Review all screenshots for clarity
2. Ensure no sensitive information is visible
3. Rename files if needed for clarity
4. Update README.md to reference screenshots correctly
5. Commit screenshots to git:

```bash
git add screenshots/
git commit -m "Add application screenshots for documentation"
```

## Optional: Create a Demo Video

For extra credit, create a short video (1-2 minutes) demonstrating:
1. Starting both servers
2. Navigating through all pages
3. Adding a detection
4. Applying filters
5. Searching manufacturers

Use OBS Studio (free, cross-platform) or SimpleScreenRecorder (Linux).

## Notes

- Take screenshots in a clean browser window (close unnecessary tabs)
- Use a consistent screen resolution
- Ensure all text is readable
- Check that the UI is fully loaded before capturing
- Include both success and working states (not just empty states)
- Show realistic data, not just test data like "test", "abc", etc.

---

**Ready to capture?** Start your servers and follow the checklist above! 📷
