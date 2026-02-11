import { NavLink } from 'react-router-dom';
import { ROUTES, APP_NAME } from '../../config/constants';

const menuItems = [
  { path: ROUTES.DASHBOARD, label: 'Dashboard', icon: '📊' },
  { path: ROUTES.USERS, label: 'Cidadãos', icon: '👥' },
  { path: ROUTES.VEHICLES, label: 'Veículos', icon: '🛴' },
  { path: ROUTES.CERTIFICATES, label: 'Certificações', icon: '✅' },
  { path: ROUTES.COURSE_MANAGEMENT, label: 'Curso', icon: '📚' },
  { path: ROUTES.QUESTIONS, label: 'Questões', icon: '❓' },
  { path: ROUTES.REPORTS, label: 'Relatórios', icon: '📈' },
];

export function Sidebar() {
  return (
    <aside className="fixed inset-y-0 left-0 w-64 bg-primary-500 text-white flex flex-col z-30">
      {/* Logo */}
      <div className="h-16 flex items-center px-6 border-b border-primary-400">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-accent-500 rounded-lg flex items-center justify-center text-sm font-bold">
            CM
          </div>
          <div>
            <h1 className="text-sm font-bold leading-tight">CadastraMobi</h1>
            <p className="text-[10px] text-gray-300 leading-tight">Painel da Prefeitura</p>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
        {menuItems.map(item => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) =>
              `sidebar-link ${isActive ? 'sidebar-link-active' : 'sidebar-link-inactive'}`
            }
          >
            <span className="text-lg">{item.icon}</span>
            <span>{item.label}</span>
          </NavLink>
        ))}
      </nav>

      {/* Footer */}
      <div className="px-4 py-3 border-t border-primary-400">
        <p className="text-xs text-gray-400">{APP_NAME}</p>
        <p className="text-[10px] text-gray-500">v1.0.0</p>
      </div>
    </aside>
  );
}
