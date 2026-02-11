import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getAllVehicles } from '../services/vehicles.service';
import { maskCPF, formatDate } from '../utils/formatters';
import type { ScooterWithOwner } from '../types/scooter.types';

export function Vehicles() {
  const [vehicles, setVehicles] = useState<ScooterWithOwner[]>([]);
  const [count, setCount] = useState(0);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(0);

  useEffect(() => { load(); }, [search, page]);

  async function load() {
    setLoading(true);
    try {
      const result = await getAllVehicles({ search, page, pageSize: 20 });
      setVehicles(result.data);
      setCount(result.count);
    } finally { setLoading(false); }
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Frota de Veículos</h1>
        <p className="text-gray-500 mt-1">{count} veículos registrados</p>
      </div>

      <div className="bg-white rounded-xl shadow-sm p-4">
        <input type="text" placeholder="Buscar por chassi, marca ou modelo..." value={search}
          onChange={e => { setSearch(e.target.value); setPage(0); }}
          className="w-full max-w-md px-4 py-2 border border-gray-300 rounded-lg text-sm" />
      </div>

      <div className="bg-white rounded-xl shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Chassi</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Marca/Modelo</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Cor</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Ano</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Proprietário</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Fotos</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Cadastro</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Ação</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {loading ? (
                <tr><td colSpan={8} className="px-4 py-8 text-center text-gray-400">Carregando...</td></tr>
              ) : vehicles.length === 0 ? (
                <tr><td colSpan={8} className="px-4 py-8 text-center text-gray-400">Nenhum veículo encontrado</td></tr>
              ) : vehicles.map(v => (
                <tr key={v.id} className="hover:bg-gray-50">
                  <td className="px-4 py-3 text-sm font-mono">{v.chassis}</td>
                  <td className="px-4 py-3 text-sm">{v.brand} {v.model}</td>
                  <td className="px-4 py-3 text-sm text-gray-500">{v.color || '-'}</td>
                  <td className="px-4 py-3 text-sm text-gray-500">{v.year || '-'}</td>
                  <td className="px-4 py-3 text-sm">
                    <span>{v.owner_name}</span>
                    <span className="text-gray-400 text-xs block">{maskCPF(v.owner_cpf)}</span>
                  </td>
                  <td className="px-4 py-3 text-sm text-gray-500">{v.image_count}</td>
                  <td className="px-4 py-3 text-sm text-gray-500">{formatDate(v.created_at)}</td>
                  <td className="px-4 py-3">
                    <Link to={`/vehicles/${v.id}`} className="text-accent-500 hover:text-accent-700 text-sm">Ver</Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
