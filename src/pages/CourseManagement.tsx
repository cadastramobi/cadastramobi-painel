import { useEffect, useState } from 'react';
import { getAllModules } from '../services/courses.service';
import { getModuleCompletionStats } from '../services/dashboard.service';

export function CourseManagement() {
  const [modules, setModules] = useState<any[]>([]);
  const [stats, setStats] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      try {
        const [m, s] = await Promise.all([getAllModules(), getModuleCompletionStats()]);
        setModules(m);
        setStats(s);
      } finally { setLoading(false); }
    }
    load();
  }, []);

  if (loading) return <div className="flex justify-center py-12"><div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary-500"></div></div>;

  const moduleKeys = ['module_1', 'module_2', 'module_3', 'module_4'];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Gestão do Curso</h1>
        <p className="text-gray-500 mt-1">{modules.length} módulos ativos</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {modules.map((m: any, i: number) => (
          <div key={m.id} className="bg-white rounded-xl shadow-sm p-6">
            <div className="flex items-start justify-between mb-4">
              <div>
                <span className="text-xs font-medium text-accent-500 uppercase">Módulo {m.module_number}</span>
                <h3 className="text-lg font-semibold text-gray-800 mt-1">{m.title}</h3>
                <p className="text-sm text-gray-500 mt-1">{m.description}</p>
              </div>
              <span className={`px-2 py-1 text-xs rounded-full ${m.is_active ? 'bg-success-50 text-success-700' : 'bg-gray-100 text-gray-500'}`}>
                {m.is_active ? 'Ativo' : 'Inativo'}
              </span>
            </div>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between"><span className="text-gray-500">Tema</span><span className="font-medium capitalize">{m.theme}</span></div>
              <div className="flex justify-between"><span className="text-gray-500">Duração do Vídeo</span><span className="font-medium">{Math.floor((m.video_duration || 0) / 60)}min</span></div>
              <div className="flex justify-between"><span className="text-gray-500">Completaram</span><span className="font-medium text-accent-500">{stats?.[moduleKeys[i]] || 0} cidadãos</span></div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
