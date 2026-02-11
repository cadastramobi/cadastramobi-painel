import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getAllUsers } from '../services/users.service';
import { maskCPF, formatDate, countModulesCompleted, getUserStatus, getStatusLabel, getStatusColor } from '../utils/formatters';
import { exportToCSV } from '../utils/exportCSV';
import type { User } from '../types/user.types';

type StatusFilter = 'all' | 'certified' | 'in_progress' | 'not_started';

export function Users() {
  const [users, setUsers] = useState<User[]>([]);
  const [count, setCount] = useState(0);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [status, setStatus] = useState<StatusFilter>('all');
  const [page, setPage] = useState(0);

  useEffect(() => {
    load();
  }, [search, status, page]);

  async function load() {
    setLoading(true);
    try {
      const result = await getAllUsers({ search, status, page, pageSize: 20 });
      setUsers(result.data);
      setCount(result.count);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  }

  function handleExport() {
    const exportData = users.map(u => ({
      nome: u.full_name,
      cpf: u.cpf,
      email: u.email,
      data_nascimento: u.birth_date,
      perfil_completo: u.profile_completed ? 'Sim' : 'Não',
      modulos_completos: countModulesCompleted(u.course_modules_progress),
      certificado: u.has_verified_badge ? 'Sim' : 'Não',
      data_cadastro: u.created_at,
    }));
    exportToCSV(exportData, 'cidadaos');
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Gestão de Cidadãos</h1>
          <p className="text-gray-500 mt-1">{count} cidadãos cadastrados</p>
        </div>
        <button onClick={handleExport} className="px-4 py-2 bg-primary-500 text-white rounded-lg hover:bg-primary-600 text-sm">
          📥 Exportar CSV
        </button>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-xl shadow-sm p-4 flex flex-wrap gap-4 items-center">
        <input
          type="text"
          placeholder="Buscar por nome, CPF ou email..."
          value={search}
          onChange={e => { setSearch(e.target.value); setPage(0); }}
          className="flex-1 min-w-[250px] px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-accent-500 text-sm"
        />
        <select
          value={status}
          onChange={e => { setStatus(e.target.value as StatusFilter); setPage(0); }}
          className="px-4 py-2 border border-gray-300 rounded-lg text-sm"
        >
          <option value="all">Todos</option>
          <option value="certified">Certificados</option>
          <option value="in_progress">Em Progresso</option>
          <option value="not_started">Sem Início</option>
        </select>
      </div>

      {/* Table */}
      <div className="bg-white rounded-xl shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Nome</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">CPF</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Email</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Módulos</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Cadastro</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Ação</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {loading ? (
                <tr><td colSpan={7} className="px-4 py-8 text-center text-gray-400">Carregando...</td></tr>
              ) : users.length === 0 ? (
                <tr><td colSpan={7} className="px-4 py-8 text-center text-gray-400">Nenhum cidadão encontrado</td></tr>
              ) : users.map(u => {
                const userStatus = getUserStatus(u);
                return (
                  <tr key={u.id} className="hover:bg-gray-50">
                    <td className="px-4 py-3 text-sm font-medium text-gray-900">
                      {u.full_name}
                      {u.has_verified_badge && <span className="ml-1" title="Condutor Verificado">✅</span>}
                    </td>
                    <td className="px-4 py-3 text-sm text-gray-500">{maskCPF(u.cpf)}</td>
                    <td className="px-4 py-3 text-sm text-gray-500">{u.email}</td>
                    <td className="px-4 py-3 text-sm text-gray-500">{countModulesCompleted(u.course_modules_progress)}/4</td>
                    <td className="px-4 py-3">
                      <span className={`px-2 py-1 text-xs font-medium rounded-full ${getStatusColor(userStatus)}`}>
                        {getStatusLabel(userStatus)}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-sm text-gray-500">{formatDate(u.created_at)}</td>
                    <td className="px-4 py-3">
                      <Link to={`/users/${u.id}`} className="text-accent-500 hover:text-accent-700 text-sm font-medium">
                        Ver detalhes
                      </Link>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        {count > 20 && (
          <div className="px-4 py-3 border-t border-gray-200 flex items-center justify-between">
            <p className="text-sm text-gray-500">Página {page + 1} de {Math.ceil(count / 20)}</p>
            <div className="flex gap-2">
              <button onClick={() => setPage(p => Math.max(0, p - 1))} disabled={page === 0} className="px-3 py-1 border rounded text-sm disabled:opacity-50">Anterior</button>
              <button onClick={() => setPage(p => p + 1)} disabled={(page + 1) * 20 >= count} className="px-3 py-1 border rounded text-sm disabled:opacity-50">Próximo</button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
