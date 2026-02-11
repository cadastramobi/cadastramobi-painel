import { supabase } from '../config/supabase';
import type { DashboardStats, ModuleCompletionStats, ProgressDistribution, BrandDistribution, RecentUser, RecentCertification } from '../types/dashboard.types';
import type { ModuleProgress } from '../types/user.types';

export async function getDashboardStats(): Promise<DashboardStats> {
  const now = new Date();
  const thirtyDaysAgo = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000).toISOString();
  const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1).toISOString();

  const [usersRes, certifiedRes, vehiclesRes, newUsersRes, certMonthRes] = await Promise.all([
    supabase.from('profiles').select('id', { count: 'exact', head: true }),
    supabase.from('profiles').select('id', { count: 'exact', head: true }).eq('has_verified_badge', true),
    supabase.from('scooters').select('id', { count: 'exact', head: true }).eq('is_active', true),
    supabase.from('profiles').select('id', { count: 'exact', head: true }).gte('created_at', thirtyDaysAgo),
    supabase.from('profiles').select('id', { count: 'exact', head: true }).not('certificate_issued_at', 'is', null).gte('certificate_issued_at', startOfMonth),
  ]);

  const totalUsers = usersRes.count || 0;
  const certifiedUsers = certifiedRes.count || 0;

  return {
    totalUsers,
    certifiedUsers,
    totalVehicles: vehiclesRes.count || 0,
    certificationRate: totalUsers > 0 ? (certifiedUsers / totalUsers) * 100 : 0,
    newUsersLast30Days: newUsersRes.count || 0,
    certificatesThisMonth: certMonthRes.count || 0,
  };
}

export async function getModuleCompletionStats(): Promise<ModuleCompletionStats> {
  const { data, error } = await supabase
    .from('profiles')
    .select('course_modules_progress');

  if (error) throw error;

  const stats = { module_1: 0, module_2: 0, module_3: 0, module_4: 0 };
  
  (data || []).forEach((row: { course_modules_progress: ModuleProgress | null }) => {
    const p = row.course_modules_progress;
    if (p) {
      if (p.module_1) stats.module_1++;
      if (p.module_2) stats.module_2++;
      if (p.module_3) stats.module_3++;
      if (p.module_4) stats.module_4++;
    }
  });

  return stats;
}

export async function getProgressDistribution(): Promise<ProgressDistribution> {
  const { data, error } = await supabase
    .from('profiles')
    .select('has_verified_badge, course_modules_progress');

  if (error) throw error;

  let noCourse = 0, inProgress = 0, certified = 0;
  
  (data || []).forEach((row: { has_verified_badge: boolean; course_modules_progress: ModuleProgress | null }) => {
    if (row.has_verified_badge) {
      certified++;
    } else {
      const p = row.course_modules_progress;
      const completed = p ? Object.values(p).filter(Boolean).length : 0;
      if (completed > 0) inProgress++;
      else noCourse++;
    }
  });

  return { noCourse, inProgress, certified };
}

export async function getTopBrands(): Promise<BrandDistribution[]> {
  const { data, error } = await supabase
    .from('scooters')
    .select('brand')
    .eq('is_active', true);

  if (error) throw error;

  const brandMap: Record<string, number> = {};
  (data || []).forEach((row: { brand: string }) => {
    brandMap[row.brand] = (brandMap[row.brand] || 0) + 1;
  });

  return Object.entries(brandMap)
    .map(([brand, total]) => ({ brand, total }))
    .sort((a, b) => b.total - a.total)
    .slice(0, 10);
}

export async function getRecentUsers(): Promise<RecentUser[]> {
  const { data, error } = await supabase
    .from('profiles')
    .select('id, full_name, email, created_at, has_verified_badge')
    .order('created_at', { ascending: false })
    .limit(5);

  if (error) throw error;
  return data || [];
}

export async function getRecentCertifications(): Promise<RecentCertification[]> {
  const { data, error } = await supabase
    .from('profiles')
    .select('id, full_name, certificate_id, certificate_issued_at')
    .not('certificate_id', 'is', null)
    .order('certificate_issued_at', { ascending: false })
    .limit(5);

  if (error) throw error;
  return (data || []) as RecentCertification[];
}
