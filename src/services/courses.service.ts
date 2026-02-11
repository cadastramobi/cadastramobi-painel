import { supabase } from '../config/supabase';

export async function getAllModules() {
  const { data, error } = await supabase
    .from('course_modules')
    .select('*')
    .order('display_order');

  if (error) throw error;
  return data || [];
}

export async function getModuleQuestions(moduleId: string) {
  const { data, error } = await supabase
    .from('questions')
    .select('*')
    .eq('module_id', moduleId)
    .order('created_at');

  if (error) throw error;
  return data || [];
}

export async function getAllQuestions(options?: {
  moduleId?: string;
  difficulty?: string;
  search?: string;
}) {
  let query = supabase
    .from('questions')
    .select('*, course_modules(title)');

  if (options?.moduleId) query = query.eq('module_id', options.moduleId);
  if (options?.difficulty) query = query.eq('difficulty', options.difficulty);
  if (options?.search) query = query.ilike('question_text', `%${options.search}%`);

  const { data, error } = await query.order('created_at', { ascending: false });
  if (error) throw error;
  return data || [];
}

export async function createQuestion(question: {
  question_text: string;
  option_a: string;
  option_b: string;
  option_c: string;
  option_d: string;
  correct_answer: string;
  explanation?: string;
  difficulty: string;
  category?: string;
  module_id?: string;
}) {
  const { data, error } = await supabase
    .from('questions')
    .insert(question)
    .select()
    .single();

  if (error) throw error;
  return data;
}

export async function updateQuestion(id: string, updates: Record<string, unknown>) {
  const { data, error } = await supabase
    .from('questions')
    .update(updates)
    .eq('id', id)
    .select()
    .single();

  if (error) throw error;
  return data;
}

export async function toggleQuestionActive(id: string, isActive: boolean) {
  return updateQuestion(id, { is_active: isActive });
}

export async function deleteQuestion(id: string) {
  const { error } = await supabase
    .from('questions')
    .delete()
    .eq('id', id);

  if (error) throw error;
}
