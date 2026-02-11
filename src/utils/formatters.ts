import { format, parseISO, formatDistanceToNow } from 'date-fns';
import { ptBR } from 'date-fns/locale';

export function formatCPF(cpf: string): string {
  const clean = cpf.replace(/\D/g, '');
  if (clean.length !== 11) return cpf;
  return `${clean.slice(0, 3)}.${clean.slice(3, 6)}.${clean.slice(6, 9)}-${clean.slice(9)}`;
}

export function maskCPF(cpf: string): string {
  const clean = cpf.replace(/\D/g, '');
  if (clean.length !== 11) return '***.***.***-**';
  return `***.${clean.slice(3, 6)}.${clean.slice(6, 9)}-**`;
}

export function formatDate(dateStr: string): string {
  try {
    return format(parseISO(dateStr), 'dd/MM/yyyy', { locale: ptBR });
  } catch {
    return dateStr;
  }
}

export function formatDateTime(dateStr: string): string {
  try {
    return format(parseISO(dateStr), "dd/MM/yyyy 'às' HH:mm", { locale: ptBR });
  } catch {
    return dateStr;
  }
}

export function formatRelativeDate(dateStr: string): string {
  try {
    return formatDistanceToNow(parseISO(dateStr), { addSuffix: true, locale: ptBR });
  } catch {
    return dateStr;
  }
}

export function formatPercentage(value: number): string {
  return `${value.toFixed(1)}%`;
}

export function countModulesCompleted(progress: Record<string, boolean> | null): number {
  if (!progress) return 0;
  return Object.values(progress).filter(Boolean).length;
}

export function getUserStatus(user: { has_verified_badge: boolean; course_modules_progress: Record<string, boolean> | null }): 'certified' | 'in_progress' | 'not_started' {
  if (user.has_verified_badge) return 'certified';
  const completed = countModulesCompleted(user.course_modules_progress);
  return completed > 0 ? 'in_progress' : 'not_started';
}

export function getStatusLabel(status: string): string {
  switch (status) {
    case 'certified': return 'Certificado';
    case 'in_progress': return 'Em Progresso';
    case 'not_started': return 'Sem Início';
    default: return status;
  }
}

export function getStatusColor(status: string): string {
  switch (status) {
    case 'certified': return 'bg-success-50 text-success-700';
    case 'in_progress': return 'bg-warning-50 text-warning-600';
    case 'not_started': return 'bg-gray-100 text-gray-600';
    default: return 'bg-gray-100 text-gray-600';
  }
}
