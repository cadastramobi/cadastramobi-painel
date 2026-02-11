import { useAdminAuth } from '../../contexts/AdminAuthContext';

export function Header() {
  const { admin, signOut } = useAdminAuth();

  return (
    <header className="h-16 bg-white border-b border-gray-200 flex items-center justify-between px-6 sticky top-0 z-20">
      <div>
        <h2 className="text-lg font-semibold text-gray-800">Painel Administrativo</h2>
      </div>
      <div className="flex items-center gap-4">
        <div className="text-right">
          <p className="text-sm font-medium text-gray-700">{admin?.full_name}</p>
          <p className="text-xs text-gray-500">{admin?.email}</p>
        </div>
        <button
          onClick={signOut}
          className="px-3 py-1.5 text-sm text-red-600 hover:bg-red-50 rounded-lg transition-colors"
        >
          Sair
        </button>
      </div>
    </header>
  );
}
