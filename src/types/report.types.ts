export type ReportType =
  | 'general'
  | 'certified_users'
  | 'fleet'
  | 'educational_progress'
  | 'temporal_analysis'
  | 'compliance';

export interface ReportConfig {
  type: ReportType;
  title: string;
  description: string;
  icon: string;
}

export const AVAILABLE_REPORTS: ReportConfig[] = [
  {
    type: 'general',
    title: 'Relatório Geral',
    description: 'Resumo executivo com todos os KPIs do sistema',
    icon: '📊',
  },
  {
    type: 'certified_users',
    title: 'Cidadãos Certificados',
    description: 'Lista de todos os condutores habilitados',
    icon: '✅',
  },
  {
    type: 'fleet',
    title: 'Frota Municipal',
    description: 'Inventário completo de veículos registrados',
    icon: '🛴',
  },
  {
    type: 'educational_progress',
    title: 'Progresso Educacional',
    description: 'Análise de engajamento no curso por módulo',
    icon: '📚',
  },
  {
    type: 'temporal_analysis',
    title: 'Análise Temporal',
    description: 'Evolução mensal de cadastros e certificações',
    icon: '📈',
  },
  {
    type: 'compliance',
    title: 'Relatório de Compliance',
    description: '% de condutores certificados vs. não certificados',
    icon: '📋',
  },
];
