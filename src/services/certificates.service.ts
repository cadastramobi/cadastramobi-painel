import { supabase } from '../config/supabase';

export async function getCertifiedUsers(options?: {
  search?: string;
  page?: number;
  pageSize?: number;
}) {
  const page = options?.page || 0;
  const pageSize = options?.pageSize || 20;
  const from = page * pageSize;
  const to = from + pageSize - 1;

  let query = supabase
    .from('profiles')
    .select('id, full_name, cpf, email, certificate_id, certificate_issued_at, has_verified_badge', { count: 'exact' })
    .not('certificate_id', 'is', null);

  if (options?.search) {
    const s = options.search;
    query = query.or(`full_name.ilike.%${s}%,cpf.ilike.%${s}%,certificate_id.ilike.%${s}%`);
  }

  const { data, error, count } = await query
    .order('certificate_issued_at', { ascending: false })
    .range(from, to);

  if (error) throw error;
  return { data: data || [], count: count || 0 };
}

export async function verifyCertificate(certificateId: string) {
  const { data, error } = await supabase
    .from('profiles')
    .select('id, full_name, cpf, email, certificate_id, certificate_issued_at, has_verified_badge')
    .eq('certificate_id', certificateId)
    .single();

  if (error) return null;
  return data;
}
