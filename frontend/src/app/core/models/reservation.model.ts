export interface Reservation {
  id?: number;
  client_id: number;
  car_id: number;
  start_date: string;
  end_date: string;
  total_price: number;
  status: 'pending' | 'confirmed' | 'active' | 'completed' | 'cancelled';
  pickup_location?: string;
  return_location?: string;
  notes?: string;
  created_at?: string;
  // Joined fields from API
  client_name?: string;
  car_brand?: string;
  car_model?: string;
}