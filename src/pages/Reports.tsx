import { AVAILABLE_REPORTS } from '../types/report.types';

export function Reports() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Relatórios</h1>
        <p className="text-gray-500 mt-1">Gere relatórios para a gestão municipal</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {AVAILABLE_REPORTS.map(report => (
          <div key={report.type} className="bg-white rounded-xl shadow-sm p-6 hover:shadow-md transition-shadow cursor-pointer border border-gray-100">
            <div className="text-3xl mb-3">{report.icon}</div>
            <h3 className="text-lg font-semibold text-gray-800">{report.title}</h3>
            <p className="text-sm text-gray-500 mt-2">{report.description}</p>
            <div className="mt-4 flex gap-2">
              <button className="px-3 py-1.5 bg-accent-500 text-white text-xs rounded-lg hover:bg-accent-600">📄 CSV</button>
              <button className="px-3 py-1.5 bg-primary-500 text-white text-xs rounded-lg hover:bg-primary-600">📑 PDF</button>
            </div>
          </div>
        ))}
      </div>

      <div className="bg-white rounded-xl shadow-sm p-6">
        <h3 className="text-lg font-semibold text-gray-800 mb-2">Em Desenvolvimento</h3>
        <p className="text-sm text-gray-500">A exportação de relatórios em PDF e CSV será implementada nas próximas versões. Por enquanto, utilize as opções de exportação disponíveis nas páginas de Cidadãos e Certificações.</p>
      </div>
    </div>
  );
}
