import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { DetectionResponse, DetectionCreate } from '../models/detection.model';
import { ManufacturerResponse } from '../models/manufacturer.model';
import { StatsResponse } from '../models/stats.model';

@Injectable({
  providedIn: 'root'
})
export class DroneApiService {
  private apiUrl = 'http://localhost:8080/api/v1';

  constructor(private http: HttpClient) {}

  // Get all detections with pagination and filters
  getDetections(
    page: number = 1,
    limit: number = 20,
    manufacturerId?: number,
    location?: string
  ): Observable<DetectionResponse> {
    let params = new HttpParams()
      .set('page', page.toString())
      .set('limit', limit.toString());

    if (manufacturerId) {
      params = params.set('manufacturer_id', manufacturerId.toString());
    }

    if (location) {
      params = params.set('location', location);
    }

    return this.http.get<DetectionResponse>(`${this.apiUrl}/detections`, { params });
  }

  // Get latest 5 detections
  getLatestDetections(): Observable<DetectionResponse> {
    return this.http.get<DetectionResponse>(`${this.apiUrl}/detections/latest`);
  }

  // Create a new detection
  createDetection(detection: DetectionCreate): Observable<DetectionResponse> {
    return this.http.post<DetectionResponse>(`${this.apiUrl}/detections`, detection);
  }

  // Get all manufacturers
  getManufacturers(): Observable<ManufacturerResponse> {
    return this.http.get<ManufacturerResponse>(`${this.apiUrl}/manufacturers`);
  }

  // Get stats
  getStats(): Observable<StatsResponse> {
    return this.http.get<StatsResponse>(`${this.apiUrl}/stats`);
  }
}
