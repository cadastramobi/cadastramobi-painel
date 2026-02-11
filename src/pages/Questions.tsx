import { useEffect, useState } from 'react';
import { getAllQuestions, getAllModules, toggleQuestionActive } from '../services/courses.service';

export function Questions() {
  const [questions, setQuestions] = useState<any[]>([]);
  const [modules, setModules] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [moduleFilter, setModuleFilter] = useState('');
  const [search, setSearch] = useState('');

  useEffect(() => { load(); }, [moduleFilter, search]);

  async function load() {
    setLoading(true);
    try {
      const [q, m] = await Promise.all([
        getAllQuestions({ moduleId: moduleFilter || undefined, search: search || undefined }),
        getAllModules(),
      ]);
      setQuestions(q);
      setModules(m);
    } finally { setLoading(false); }
  }

  async function handleToggle(id: string, current: boolean) {
    await toggleQuestionActive(id, !current);
    load();
  }

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-gray-900">Banco de Questões</h1>

      <div className="bg-white rounded-xl shadow-sm p-4 flex flex-wrap gap-4">
        <input type="text" placeholder="Buscar questão..." value={search} onChange={e => setSearch(e.target.value)}
          className="flex-1 min-w-[200px] px-4 py-2 border border-gray-300 rounded-lg text-sm" />
        <select value={moduleFilter} onChange={e => setModuleFilter(e.target.value)}
          className="px-4 py-2 border border-gray-300 rounded-lg text-sm">
          <option value="">Todos os módulos</option>
          {modules.map((m: any) => <option key={m.id} value={m.id}>{m.title}</option>)}
        </select>
      </div>

      <div className="bg-white rounded-xl shadow-sm overflow-hidden">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Questão</th>
              <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Módulo</th>
              <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Dificuldade</th>
              <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Resposta</th>
              <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
              <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Ação</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {loading ? (
              <tr><td colSpan={6} className="px-4 py-8 text-center text-gray-400">Carregando...</td></tr>
            ) : questions.length === 0 ? (
              <tr><td colSpan={6} className="px-4 py-8 text-center text-gray-400">Nenhuma questão encontrada</td></tr>
            ) : questions.map((q: any) => (
              <tr key={q.id} className="hover:bg-gray-50">
                <td className="px-4 py-3 text-sm max-w-xs truncate">{q.question_text}</td>
                <td className="px-4 py-3 text-sm text-gray-500">{q.course_modules?.title || '-'}</td>
                <td className="px-4 py-3"><span className="text-xs capitalize px-2 py-1 rounded-full bg-gray-100">{q.difficulty}</span></td>
                <td className="px-4 py-3 text-sm font-medium uppercase">{q.correct_answer}</td>
                <td className="px-4 py-3">
                  <span className={`text-xs px-2 py-1 rounded-full ${q.is_active ? 'bg-success-50 text-success-700' : 'bg-gray-100 text-gray-500'}`}>
                    {q.is_active ? 'Ativa' : 'Inativa'}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <button onClick={() => handleToggle(q.id, q.is_active)} className="text-accent-500 hover:text-accent-700 text-sm">
                    {q.is_active ? 'Desativar' : 'Ativar'}
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
