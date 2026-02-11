export interface Scooter {
  id: string;
  user_id: string;
  chassis: string;
  brand: string;
  model: string;
  color?: string;
  year?: number;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

export interface ScooterImage {
  id: string;
  scooter_id: string;
  storage_path: string;
  upload_order: number;
  created_at: string;
}

export interface ScooterWithOwner extends Scooter {
  owner_name: string;
  owner_cpf: string;
  owner_verified: boolean;
  image_count: number;
}
