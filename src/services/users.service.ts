import { supabase } from '../config/supabase';
import type { User } from '../types/user.types';

export async function getAllUsers(options?: {
  search?: string;
  status?: 'all' | 'certified' | 'in_progress' | 'not_started';
  page?: number;
  pageSize?: number;
}): Promise<{ data: User[]; count: number }> {
  const page = options?.page || 0;
  const pageSize = options?.pageSize || 20;
  const from = page * pageSize;
  const to = from + pageSize - 1;

  let query = supabase
    .from('profiles')
    .select('*', { count: 'exact' });

  if (options?.search) {
    const s = options.search;
    query = query.or(`full_name.ilike.%${s}%,email.ilike.%${s}%,cpf.ilike.%${s}%`);
  }

  if (options?.status === 'certified') {
    query = query.eq('has_verified_badge', true);
  } else if (options?.status === 'not_started') {
    query = query.eq('has_verified_badge', false);
  }

  const { data, error, count } = await query
    .order('created_at', { ascending: false })
    .range(from, to);

  if (error) throw error;
  
  let filtered = data || [];
  if (options?.status === 'in_progress') {
    filtered = filtered.filter((u: User) => {
      if (u.has_verified_badge) return false;
      const p = u.course_modules_progress;
      return p && Object.values(p).some(Boolean);
    });
  } else if (options?.status === 'not_started') {
    filtered = filtered.filter((u: User) => {
      const p = u.course_modules_progress;
      return !p || !Object.values(p).some(Boolean);
    });
  }

  return { data: filtered as User[], count: count || 0 };
}

export async function getUserById(id: string): Promise<User | null> {
  const { data, error } = await supabase
    .from('profiles')
    .select('*')
    .eq('id', id)
    .single();

  if (error) return null;
  return data as User;
}

export async function getUserVehicles(userId: string) {
  const { data, error } = await supabase
    .from('scooters')
    .select('*, scooter_images(*)')
    .eq('user_id', userId)
    .eq('is_active', true)
    .order('created_at', { ascending: false });

  if (error) throw error;
  return data || [];
}

export async function getUserExamSessions(userId: string) {
  const { data, error } = await supabase
    .from('exam_sessions')
    .select('*')
    .eq('user_id', userId)
    .order('created_at', { ascending: false });

  if (error) throw error;
  return data || [];
}
