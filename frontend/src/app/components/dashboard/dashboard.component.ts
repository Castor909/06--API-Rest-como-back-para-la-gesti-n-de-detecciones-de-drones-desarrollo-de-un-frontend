import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { DroneApiService } from '../../services/drone-api.service';
import { Stats } from '../../models/stats.model';
import { Detection } from '../../models/detection.model';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css']
})
export class DashboardComponent implements OnInit {
  stats: Stats | null = null;
  latestDetections: Detection[] = [];
  loading = true;
  error: string | null = null;

  constructor(private apiService: DroneApiService) {}

  ngOnInit(): void {
    this.loadDashboardData();
  }

  loadDashboardData(): void {
    this.loading = true;
    this.error = null;

    // Load stats
    this.apiService.getStats().subscribe({
      next: (response) => {
        this.stats = response.data;
      },
      error: (err) => {
        this.error = 'Failed to load statistics';
        console.error('Error loading stats:', err);
        this.loading = false;
      }
    });

    // Load latest detections
    this.apiService.getLatestDetections().subscribe({
      next: (response) => {
        this.latestDetections = Array.isArray(response.data) ? response.data : [response.data];
        this.loading = false;
      },
      error: (err) => {
        this.error = 'Failed to load latest detections';
        console.error('Error loading latest detections:', err);
        this.loading = false;
      }
    });
  }

  formatDate(dateString: string): string {
    const date = new Date(dateString);
    return date.toLocaleString();
  }

  getSignalStrength(rssi: number): string {
    if (rssi >= -50) return 'Excellent';
    if (rssi >= -60) return 'Good';
    if (rssi >= -70) return 'Fair';
    return 'Weak';
  }

  getSignalClass(rssi: number): string {
    if (rssi >= -50) return 'badge-success';
    if (rssi >= -60) return 'badge-success';
    if (rssi >= -70) return 'badge-warning';
    return 'badge-danger';
  }
}
