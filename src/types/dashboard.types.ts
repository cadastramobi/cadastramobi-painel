export interface DashboardStats {
  totalUsers: number;
  certifiedUsers: number;
  totalVehicles: number;
  certificationRate: number;
  newUsersLast30Days: number;
  certificatesThisMonth: number;
}

export interface ModuleCompletionStats {
  module_1: number;
  module_2: number;
  module_3: number;
  module_4: number;
}

export interface ProgressDistribution {
  noCourse: number;
  inProgress: number;
  certified: number;
}

export interface BrandDistribution {
  brand: string;
  total: number;
}

export interface MonthlyData {
  month: string;
  registrations: number;
  certifications: number;
}

export interface RecentUser {
  id: string;
  full_name: string;
  email: string;
  created_at: string;
  has_verified_badge: boolean;
}

export interface RecentCertification {
  id: string;
  full_name: string;
  certificate_id: string;
  certificate_issued_at: string;
}
