import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { getUserById, getUserVehicles, getUserExamSessions } from '../services/users.service';
import { formatCPF, formatDate, formatDateTime, countModulesCompleted } from '../utils/formatters';
import type { User } from '../types/user.types';

export function UserDetail() {
  const { id } = useParams<{ id: string }>();
  const [user, setUser] = useState<User | null>(null);
  const [vehicles, setVehicles] = useState<any[]>([]);
  const [exams, setExams] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (id) load(id);
  }, [id]);

  async function load(userId: string) {
    try {
      const [u, v, e] = await Promise.all([
        getUserById(userId),
        getUserVehicles(userId),
        getUserExamSessions(userId),
      ]);
      setUser(u);
      setVehicles(v);
      setExams(e);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  }

  if (loading) return <div className="flex justify-center py-12"><div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary-500"></div></div>;
  if (!user) return <div className="text-center py-12 text-gray-500">Cidadão não encontrado</div>;

  const modules = user.course_modules_progress || { module_1: false, module_2: false, module_3: false, module_4: false };
  const moduleNames = ['Legislação', 'Segurança', 'Direção', 'Manutenção'];

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <Link to="/users" className="text-accent-500 hover:text-accent-700 text-sm">← Voltar</Link>
        <h1 className="text-2xl font-bold text-gray-900">{user.full_name}</h1>
        {user.has_verified_badge && <span className="px-2 py-1 bg-success-50 text-success-700 text-xs font-medium rounded-full">✅ Condutor Verificado</span>}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Personal Data */}
        <div className="bg-white rounded-xl shadow-sm p-6">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">Dados Pessoais</h3>
          <dl className="space-y-3">
            <div className="flex justify-between"><dt className="text-sm text-gray-500">Nome</dt><dd className="text-sm font-medium">{user.full_name}</dd></div>
            <div className="flex justify-between"><dt className="text-sm text-gray-500">CPF</dt><dd className="text-sm font-medium">{formatCPF(user.cpf)}</dd></div>
            <div className="flex justify-between"><dt className="text-sm text-gray-500">Email</dt><dd className="text-sm font-medium">{user.email}</dd></div>
            <div className="flex justify-between"><dt className="text-sm text-gray-500">Nascimento</dt><dd className="text-sm font-medium">{formatDate(user.birth_date)}</dd></div>
            <div className="flex justify-between"><dt className="text-sm text-gray-500">Telefone</dt><dd className="text-sm font-medium">{user.phone || '-'}</dd></div>
            <div className="flex justify-between"><dt className="text-sm text-gray-500">Cadastro</dt><dd className="text-sm font-medium">{formatDateTime(user.created_at)}</dd></div>
            <div className="flex justify-between"><dt className="text-sm text-gray-500">Perfil Completo</dt><dd className="text-sm font-medium">{user.profile_completed ? '✅ Sim' : '❌ Não'}</dd></div>
          </dl>
        </div>

        {/* Course Progress */}
        <div className="bg-white rounded-xl shadow-sm p-6">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">Progresso do Curso</h3>
          <div className="mb-4">
            <div className="flex justify-between text-sm mb-1">
              <span className="text-gray-500">Progresso Geral</span>
              <span className="font-medium">{countModulesCompleted(modules)}/4 módulos</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2.5">
              <div className="bg-accent-500 h-2.5 rounded-full transition-all" style={{ width: `${(countModulesCompleted(modules) / 4) * 100}%` }}></div>
            </div>
          </div>
          <div className="space-y-2">
            {moduleNames.map((name, i) => {
              const key = `module_${i + 1}` as keyof typeof modules;
              const completed = modules[key];
              return (
                <div key={key} className="flex items-center justify-between py-2 border-b border-gray-100">
                  <span className="text-sm text-gray-700">{name}</span>
                  <span className={`text-xs font-medium px-2 py-1 rounded-full ${completed ? 'bg-success-50 text-success-700' : 'bg-gray-100 text-gray-500'}`}>
                    {completed ? '✅ Concluído' : '⏳ Pendente'}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Certificate */}
        <div className="bg-white rounded-xl shadow-sm p-6">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">Certificação</h3>
          {user.certificate_id ? (
            <dl className="space-y-3">
              <div className="flex justify-between"><dt className="text-sm text-gray-500">ID Certificado</dt><dd className="text-sm font-mono font-medium">{user.certificate_id}</dd></div>
              <div className="flex justify-between"><dt className="text-sm text-gray-500">Emissão</dt><dd className="text-sm font-medium">{user.certificate_issued_at ? formatDateTime(user.certificate_issued_at) : '-'}</dd></div>
              <div className="flex justify-between"><dt className="text-sm text-gray-500">Selo</dt><dd className="text-sm font-medium">{user.has_verified_badge ? '✅ Verificado' : '❌ Sem selo'}</dd></div>
            </dl>
          ) : (
            <p className="text-gray-400 text-sm">Ainda não certificado</p>
          )}
        </div>

        {/* Vehicles */}
        <div className="bg-white rounded-xl shadow-sm p-6">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">Veículos ({vehicles.length})</h3>
          {vehicles.length === 0 ? (
            <p className="text-gray-400 text-sm">Nenhum veículo cadastrado</p>
          ) : (
            <div className="space-y-3">
              {vehicles.map((v: any) => (
                <div key={v.id} className="flex justify-between items-center py-2 border-b border-gray-100">
                  <div>
                    <p className="text-sm font-medium">{v.brand} {v.model}</p>
                    <p className="text-xs text-gray-500">Chassi: {v.chassis}</p>
                  </div>
                  <Link to={`/vehicles/${v.id}`} className="text-accent-500 text-xs hover:underline">Ver</Link>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Exam History */}
      {exams.length > 0 && (
        <div className="bg-white rounded-xl shadow-sm p-6">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">Histórico de Provas</h3>
          <table className="min-w-full divide-y divide-gray-200">
            <thead><tr>
              <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Data</th>
              <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Nota</th>
              <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Resultado</th>
              <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Tempo</th>
            </tr></thead>
            <tbody className="divide-y divide-gray-200">
              {exams.map((e: any) => (
                <tr key={e.id}>
                  <td className="px-4 py-2 text-sm">{formatDateTime(e.created_at)}</td>
                  <td className="px-4 py-2 text-sm font-medium">{e.score ?? '-'}</td>
                  <td className="px-4 py-2"><span className={`text-xs px-2 py-1 rounded-full ${e.passed ? 'bg-success-50 text-success-700' : 'bg-danger-50 text-danger-500'}`}>{e.passed ? 'Aprovado' : 'Reprovado'}</span></td>
                  <td className="px-4 py-2 text-sm text-gray-500">{e.time_spent ? `${Math.floor(e.time_spent / 60)}min` : '-'}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
