import { Routes } from '@angular/router';
import { DashboardComponent } from './components/dashboard/dashboard.component';
import { DetectionsListComponent } from './components/detections-list/detections-list.component';
import { AddDetectionComponent } from './components/add-detection/add-detection.component';
import { ManufacturersComponent } from './components/manufacturers/manufacturers.component';

export const routes: Routes = [
  { path: '', component: DashboardComponent },
  { path: 'detections', component: DetectionsListComponent },
  { path: 'add-detection', component: AddDetectionComponent },
  { path: 'manufacturers', component: ManufacturersComponent },
  { path: '**', redirectTo: '' }
];
