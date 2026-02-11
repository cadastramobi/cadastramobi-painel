export interface ModuleProgress {
  module_1: boolean;
  module_2: boolean;
  module_3: boolean;
  module_4: boolean;
}

export interface User {
  id: string;
  email: string;
  full_name: string;
  cpf: string;
  birth_date: string;
  phone?: string;
  is_admin: boolean;
  profile_completed: boolean;
  has_verified_badge: boolean;
  course_modules_progress: ModuleProgress;
  course_progress: number;
  video_watched_time: number;
  video_completed: boolean;
  exam_attempts: number;
  exam_score?: number;
  exam_passed: boolean;
  certificate_id?: string;
  certificate_issued_at?: string;
  parental_authorization_url?: string;
  created_at: string;
  updated_at: string;
}

export interface UserWithVehicleCount extends User {
  vehicle_count: number;
}
