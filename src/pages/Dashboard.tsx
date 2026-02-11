import { useEffect, useState } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { StatCard } from '../components/charts/StatCard';
import { getDashboardStats, getModuleCompletionStats, getProgressDistribution, getTopBrands, getRecentUsers, getRecentCertifications } from '../services/dashboard.service';
import { formatPercentage, formatRelativeDate } from '../utils/formatters';
import type { DashboardStats, ModuleCompletionStats, ProgressDistribution, BrandDistribution, RecentUser, RecentCertification } from '../types/dashboard.types';

const PIE_COLORS = ['#6b7280', '#d97706', '#059669'];
const MODULE_NAMES: Record<string, string> = {
  module_1: 'Legislação',
  module_2: 'Segurança',
  module_3: 'Direção',
  module_4: 'Manutenção',
};

export function Dashboard() {
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [moduleStats, setModuleStats] = useState<ModuleCompletionStats | null>(null);
  const [progressDist, setProgressDist] = useState<ProgressDistribution | null>(null);
  const [brands, setBrands] = useState<BrandDistribution[]>([]);
  const [recentUsers, setRecentUsers] = useState<RecentUser[]>([]);
  const [recentCerts, setRecentCerts] = useState<RecentCertification[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      try {
        const [s, m, p, b, ru, rc] = await Promise.all([
          getDashboardStats(),
          getModuleCompletionStats(),
          getProgressDistribution(),
          getTopBrands(),
          getRecentUsers(),
          getRecentCertifications(),
        ]);
        setStats(s);
        setModuleStats(m);
        setProgressDist(p);
        setBrands(b);
        setRecentUsers(ru);
        setRecentCerts(rc);
      } catch (err) {
        console.error('Error loading dashboard:', err);
      } finally {
        setLoading(false);
      }
    }
    load();
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary-500"></div>
      </div>
    );
  }

  const moduleChartData = moduleStats ? Object.entries(moduleStats).map(([key, value]) => ({
    name: MODULE_NAMES[key] || key,
    completados: value,
  })) : [];

  const pieData = progressDist ? [
    { name: 'Sem Curso', value: progressDist.noCourse },
    { name: 'Em Progresso', value: progressDist.inProgress },
    { name: 'Certificados', value: progressDist.certified },
  ] : [];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
        <p className="text-gray-500 mt-1">Visão geral do sistema de certificação</p>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        <StatCard title="Total de Cidadãos" value={stats?.totalUsers || 0} icon="👥" color="blue" />
        <StatCard title="Condutores Certificados" value={stats?.certifiedUsers || 0} icon="✅" color="green" />
        <StatCard title="Veículos Registrados" value={stats?.totalVehicles || 0} icon="🛴" color="purple" />
        <StatCard title="Taxa de Certificação" value={formatPercentage(stats?.certificationRate || 0)} icon="📊" color="blue" />
        <StatCard title="Novos (30 dias)" value={stats?.newUsersLast30Days || 0} icon="📈" color="yellow" />
        <StatCard title="Certificados este mês" value={stats?.certificatesThisMonth || 0} icon="🎓" color="green" />
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Module Completion */}
        <div className="bg-white rounded-xl shadow-sm p-6">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">Completamento por Módulo</h3>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={moduleChartData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" fontSize={12} />
              <YAxis />
              <Tooltip />
              <Bar dataKey="completados" fill="#2563eb" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Progress Distribution */}
        <div className="bg-white rounded-xl shadow-sm p-6">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">Distribuição de Progresso</h3>
          <ResponsiveContainer width="100%" height={250}>
            <PieChart>
              <Pie data={pieData} cx="50%" cy="50%" innerRadius={60} outerRadius={100} dataKey="value" label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}>
                {pieData.map((_, i) => (
                  <Cell key={i} fill={PIE_COLORS[i]} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>

        {/* Top Brands */}
        <div className="bg-white rounded-xl shadow-sm p-6">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">Top Marcas de Veículos</h3>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={brands} layout="vertical">
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis type="number" />
              <YAxis dataKey="brand" type="category" fontSize={12} width={80} />
              <Tooltip />
              <Bar dataKey="total" fill="#1e3a5f" radius={[0, 4, 4, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Recent Activity */}
        <div className="bg-white rounded-xl shadow-sm p-6">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">Atividade Recente</h3>
          <div className="space-y-4">
            <div>
              <h4 className="text-sm font-medium text-gray-500 mb-2">Últimos Cadastros</h4>
              {recentUsers.map(u => (
                <div key={u.id} className="flex justify-between items-center py-1.5 text-sm">
                  <span className="text-gray-700">{u.full_name}</span>
                  <span className="text-gray-400 text-xs">{formatRelativeDate(u.created_at)}</span>
                </div>
              ))}
            </div>
            <hr />
            <div>
              <h4 className="text-sm font-medium text-gray-500 mb-2">Últimas Certificações</h4>
              {recentCerts.map(c => (
                <div key={c.id} className="flex justify-between items-center py-1.5 text-sm">
                  <span className="text-gray-700">{c.full_name}</span>
                  <span className="text-gray-400 text-xs">{formatRelativeDate(c.certificate_issued_at)}</span>
                </div>
              ))}
              {recentCerts.length === 0 && <p className="text-sm text-gray-400">Nenhuma certificação ainda</p>}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
