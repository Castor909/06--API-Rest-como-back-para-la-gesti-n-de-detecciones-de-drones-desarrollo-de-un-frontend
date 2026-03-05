import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { DroneApiService } from '../../services/drone-api.service';
import { Manufacturer } from '../../models/manufacturer.model';

@Component({
  selector: 'app-manufacturers',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './manufacturers.component.html',
  styleUrls: ['./manufacturers.component.css']
})
export class ManufacturersComponent implements OnInit {
  manufacturers: Manufacturer[] = [];
  filteredManufacturers: Manufacturer[] = [];
  loading = true;
  error: string | null = null;
  searchTerm = '';

  constructor(private apiService: DroneApiService) {}

  ngOnInit(): void {
    this.loadManufacturers();
  }

  loadManufacturers(): void {
    this.loading = true;
    this.error = null;

    this.apiService.getManufacturers().subscribe({
      next: (response) => {
        this.manufacturers = response.data;
        this.filteredManufacturers = this.manufacturers;
        this.loading = false;
      },
      error: (err) => {
        this.error = 'Failed to load manufacturers';
        console.error('Error loading manufacturers:', err);
        this.loading = false;
      }
    });
  }

  filterManufacturers(searchTerm: string): void {
    this.searchTerm = searchTerm;
    const term = searchTerm.toLowerCase().trim();

    if (!term) {
      this.filteredManufacturers = this.manufacturers;
      return;
    }

    this.filteredManufacturers = this.manufacturers.filter(m =>
      m.name.toLowerCase().includes(term) ||
      m.oui.toLowerCase().includes(term)
    );
  }

  formatDate(dateString: string): string {
    const date = new Date(dateString);
    return date.toLocaleDateString();
  }
}
