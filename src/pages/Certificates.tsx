import { useEffect, useState } from 'react';
import { getCertifiedUsers } from '../services/certificates.service';
import { maskCPF, formatDateTime } from '../utils/formatters';
import { exportToCSV } from '../utils/exportCSV';

export function Certificates() {
  const [certs, setCerts] = useState<any[]>([]);
  const [count, setCount] = useState(0);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(0);

  useEffect(() => { load(); }, [search, page]);

  async function load() {
    setLoading(true);
    try {
      const result = await getCertifiedUsers({ search, page, pageSize: 20 });
      setCerts(result.data);
      setCount(result.count);
    } finally { setLoading(false); }
  }

  function handleExport() {
    exportToCSV(certs.map((c: any) => ({
      certificado_id: c.certificate_id,
      nome: c.full_name,
      cpf: c.cpf,
      email: c.email,
      data_emissao: c.certificate_issued_at,
    })), 'certificados');
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Certificações</h1>
          <p className="text-gray-500 mt-1">{count} certificados emitidos</p>
        </div>
        <button onClick={handleExport} className="px-4 py-2 bg-primary-500 text-white rounded-lg hover:bg-primary-600 text-sm">📥 Exportar</button>
      </div>

      <div className="bg-white rounded-xl shadow-sm p-4">
        <input type="text" placeholder="Buscar por nome, CPF ou ID certificado..." value={search}
          onChange={e => { setSearch(e.target.value); setPage(0); }}
          className="w-full max-w-md px-4 py-2 border border-gray-300 rounded-lg text-sm" />
      </div>

      <div className="bg-white rounded-xl shadow-sm overflow-hidden">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">ID Certificado</th>
              <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Nome</th>
              <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">CPF</th>
              <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Email</th>
              <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Data Emissão</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {loading ? (
              <tr><td colSpan={5} className="px-4 py-8 text-center text-gray-400">Carregando...</td></tr>
            ) : certs.length === 0 ? (
              <tr><td colSpan={5} className="px-4 py-8 text-center text-gray-400">Nenhum certificado encontrado</td></tr>
            ) : certs.map((c: any) => (
              <tr key={c.id} className="hover:bg-gray-50">
                <td className="px-4 py-3 text-sm font-mono text-accent-500">{c.certificate_id}</td>
                <td className="px-4 py-3 text-sm font-medium">{c.full_name}</td>
                <td className="px-4 py-3 text-sm text-gray-500">{maskCPF(c.cpf)}</td>
                <td className="px-4 py-3 text-sm text-gray-500">{c.email}</td>
                <td className="px-4 py-3 text-sm text-gray-500">{c.certificate_issued_at ? formatDateTime(c.certificate_issued_at) : '-'}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
