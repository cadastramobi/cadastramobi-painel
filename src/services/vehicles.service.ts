import { supabase } from '../config/supabase';
import type { ScooterWithOwner } from '../types/scooter.types';

export async function getAllVehicles(options?: {
  search?: string;
  brand?: string;
  page?: number;
  pageSize?: number;
}): Promise<{ data: ScooterWithOwner[]; count: number }> {
  const page = options?.page || 0;
  const pageSize = options?.pageSize || 20;
  const from = page * pageSize;
  const to = from + pageSize - 1;

  let query = supabase
    .from('scooters')
    .select(`
      *,
      profiles!inner(full_name, cpf, has_verified_badge),
      scooter_images(id)
    `, { count: 'exact' })
    .eq('is_active', true);

  if (options?.search) {
    const s = options.search;
    query = query.or(`chassis.ilike.%${s}%,brand.ilike.%${s}%,model.ilike.%${s}%`);
  }

  if (options?.brand) {
    query = query.eq('brand', options.brand);
  }

  const { data, error, count } = await query
    .order('created_at', { ascending: false })
    .range(from, to);

  if (error) throw error;

  const vehicles: ScooterWithOwner[] = (data || []).map((v: any) => ({
    id: v.id,
    user_id: v.user_id,
    chassis: v.chassis,
    brand: v.brand,
    model: v.model,
    color: v.color,
    year: v.year,
    is_active: v.is_active,
    created_at: v.created_at,
    updated_at: v.updated_at,
    owner_name: v.profiles?.full_name || '',
    owner_cpf: v.profiles?.cpf || '',
    owner_verified: v.profiles?.has_verified_badge || false,
    image_count: v.scooter_images?.length || 0,
  }));

  return { data: vehicles, count: count || 0 };
}

export async function getVehicleById(id: string) {
  const { data, error } = await supabase
    .from('scooters')
    .select(`
      *,
      profiles(id, full_name, cpf, email, has_verified_badge),
      scooter_images(*)
    `)
    .eq('id', id)
    .single();

  if (error) throw error;
  return data;
}

export async function getVehicleBrands(): Promise<string[]> {
  const { data, error } = await supabase
    .from('scooters')
    .select('brand')
    .eq('is_active', true);

  if (error) throw error;
  const brands = [...new Set((data || []).map((v: { brand: string }) => v.brand))];
  return brands.sort();
}
