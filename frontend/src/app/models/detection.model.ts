export interface Detection {
  id: number;
  mac_address: string;
  manufacturer_id: number | null;
  manufacturer_name?: string;
  rssi: number;
  sensor_location: string;
  detected_at: string;
  created_at: string;
}

export interface DetectionCreate {
  mac: string;
  rssi: number;
  sensor_location: string;
  timestamp?: string;
}

export interface DetectionResponse {
  status: number;
  message?: string;
  data: Detection | Detection[];
  pagination?: Pagination;
}

export interface Pagination {
  current_page: number;
  per_page: number;
  total: number;
  total_pages: number;
}
