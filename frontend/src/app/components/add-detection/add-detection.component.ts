import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { DroneApiService } from '../../services/drone-api.service';
import { DetectionCreate } from '../../models/detection.model';

@Component({
  selector: 'app-add-detection',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './add-detection.component.html',
  styleUrls: ['./add-detection.component.css']
})
export class AddDetectionComponent {
  detection: DetectionCreate = {
    mac: '',
    rssi: -50,
    sensor_location: '',
    timestamp: new Date().toISOString()
  };

  loading = false;
  error: string | null = null;
  success = false;

  constructor(
    private apiService: DroneApiService,
    private router: Router
  ) {}

  validateMAC(mac: string): boolean {
    // Check MAC address format: XX:XX:XX:XX:XX:XX
    const macPattern = /^([0-9A-Fa-f]{2}[:-]){5}([0-9A-Fa-f]{2})$/;
    return macPattern.test(mac);
  }

  onSubmit(): void {
    // Validate form
    if (!this.detection.mac || !this.detection.sensor_location) {
      this.error = 'Please fill in all required fields';
      return;
    }

    if (!this.validateMAC(this.detection.mac)) {
      this.error = 'Invalid MAC address format. Use format: XX:XX:XX:XX:XX:XX';
      return;
    }

    if (this.detection.rssi > 0 || this.detection.rssi < -100) {
      this.error = 'RSSI must be between -100 and 0 dBm';
      return;
    }

    this.loading = true;
    this.error = null;
    this.success = false;

    this.apiService.createDetection(this.detection).subscribe({
      next: (response) => {
        this.loading = false;
        this.success = true;
        
        // Reset form
        this.detection = {
          mac: '',
          rssi: -50,
          sensor_location: '',
          timestamp: new Date().toISOString()
        };

        // Redirect after 2 seconds
        setTimeout(() => {
          this.router.navigate(['/detections']);
        }, 2000);
      },
      error: (err) => {
        this.loading = false;
        this.error = err.error?.message || 'Failed to create detection';
        console.error('Error creating detection:', err);
      }
    });
  }

  formatMACAddress(): void {
    // Auto-format MAC address as user types
    let mac = this.detection.mac.replace(/[^0-9A-Fa-f]/g, '');
    if (mac.length > 12) {
      mac = mac.substring(0, 12);
    }
    
    const formatted = mac.match(/.{1,2}/g)?.join(':') || mac;
    this.detection.mac = formatted.toUpperCase();
  }
}
