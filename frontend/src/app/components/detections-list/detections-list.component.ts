import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { DroneApiService } from '../../services/drone-api.service';
import { Detection, Pagination } from '../../models/detection.model';
import { Manufacturer } from '../../models/manufacturer.model';

@Component({
  selector: 'app-detections-list',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './detections-list.component.html',
  styleUrls: ['./detections-list.component.css']
})
export class DetectionsListComponent implements OnInit {
  detections: Detection[] = [];
  manufacturers: Manufacturer[] = [];
  pagination: Pagination | null = null;
  loading = true;
  error: string | null = null;

  // Filters
  currentPage = 1;
  limit = 20;
  filterManufacturerId: number | null = null;
  filterLocation = '';

  constructor(private apiService: DroneApiService) {}

  ngOnInit(): void {
    this.loadManufacturers();
    this.loadDetections();
  }

  loadManufacturers(): void {
    this.apiService.getManufacturers().subscribe({
      next: (response) => {
        this.manufacturers = response.data;
      },
      error: (err) => {
        console.error('Error loading manufacturers:', err);
      }
    });
  }

  loadDetections(): void {
    this.loading = true;
    this.error = null;

    this.apiService.getDetections(
      this.currentPage,
      this.limit,
      this.filterManufacturerId || undefined,
      this.filterLocation || undefined
    ).subscribe({
      next: (response) => {
        this.detections = Array.isArray(response.data) ? response.data : [response.data];
        this.pagination = response.pagination || null;
        this.loading = false;
      },
      error: (err) => {
        this.error = 'Failed to load detections';
        console.error('Error loading detections:', err);
        this.loading = false;
      }
    });
  }

  applyFilters(): void {
    this.currentPage = 1;
    this.loadDetections();
  }

  clearFilters(): void {
    this.filterManufacturerId = null;
    this.filterLocation = '';
    this.currentPage = 1;
    this.loadDetections();
  }

  nextPage(): void {
    if (this.pagination && this.currentPage < this.pagination.total_pages) {
      this.currentPage++;
      this.loadDetections();
    }
  }

  previousPage(): void {
    if (this.currentPage > 1) {
      this.currentPage--;
      this.loadDetections();
    }
  }

  goToPage(page: number): void {
    this.currentPage = page;
    this.loadDetections();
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
