export interface Car {
  id?: number;
  brand: string;
  model: string;
  year: number;
  license_plate: string;
  category: 'economy' | 'standard' | 'luxury' | 'SUV' | 'van';
  daily_rate: number;
  status: 'available' | 'rented' | 'maintenance';
  seats: number;
  fuel_type: 'gasoline' | 'diesel' | 'electric' | 'hybrid';
  transmission: 'manual' | 'automatic';
  image_url?: string;
  description?: string;
}