#!/bin/bash

# Test script for Drone Detection API
# This script tests all API endpoints

API_URL="http://localhost:8080/api/v1"

echo "========================================="
echo "Drone Detection API Test Script"
echo "========================================="
echo ""

# Colors for output
GREEN='\033[0;32m'
RED='\033[0;31m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# Test 1: Get Stats
echo -e "${BLUE}Test 1: GET /stats${NC}"
curl -s "${API_URL}/stats" | python3 -m json.tool
echo -e "${GREEN}✓ Stats endpoint tested${NC}"
echo ""

# Test 2: Get Manufacturers
echo -e "${BLUE}Test 2: GET /manufacturers${NC}"
curl -s "${API_URL}/manufacturers" | python3 -m json.tool | head -30
echo "..."
echo -e "${GREEN}✓ Manufacturers endpoint tested${NC}"
echo ""

# Test 3: Create a new detection
echo -e "${BLUE}Test 3: POST /detections (Create new detection)${NC}"
curl -s -X POST "${API_URL}/detections" \
  -H "Content-Type: application/json" \
  -d '{
    "mac": "60:60:1F:AA:BB:CC",
    "rssi": -55,
    "sensor_location": "Test Building - Floor 1",
    "timestamp": "2024-03-05T12:00:00Z"
  }' | python3 -m json.tool
echo -e "${GREEN}✓ Create detection endpoint tested${NC}"
echo ""

# Test 4: Get Latest Detections
echo -e "${BLUE}Test 4: GET /detections/latest${NC}"
curl -s "${API_URL}/detections/latest" | python3 -m json.tool
echo -e "${GREEN}✓ Latest detections endpoint tested${NC}"
echo ""

# Test 5: Get All Detections (first page)
echo -e "${BLUE}Test 5: GET /detections (with pagination)${NC}"
curl -s "${API_URL}/detections?page=1&limit=5" | python3 -m json.tool
echo -e "${GREEN}✓ Detections list endpoint tested${NC}"
echo ""

# Test 6: Get Detections with manufacturer filter
echo -e "${BLUE}Test 6: GET /detections (filtered by manufacturer)${NC}"
curl -s "${API_URL}/detections?manufacturer_id=1&limit=5" | python3 -m json.tool
echo -e "${GREEN}✓ Filtered detections endpoint tested${NC}"
echo ""

echo "========================================="
echo -e "${GREEN}All tests completed!${NC}"
echo "========================================="
