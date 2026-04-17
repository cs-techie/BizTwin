import { cx } from '../utils/formatters';

function Sidebar({ activePage, setActivePage }) {
  const navItems = [
    { key: 'dashboard', label: 'Overview', icon: '📊' },
    { key: 'simulation', label: 'Simulation', icon: '🧪' },
    { key: 'chat', label: 'Chat', icon: '💬' },
  ];

  return (
    <div className="fixed left-0 top-0 h-screen w-20 bg-slate-900 border-r border-white/10 flex flex-col items-center py-4 gap-6">
      {/* Logo */}
      <div className="w-12 h-12 bg-gradient-to-br from-brand-400 to-brand-600 rounded-xl flex items-center justify-center text-white font-bold text-xl">
        BT
      </div>

      {/* Nav Items */}
      <nav className="flex flex-col gap-4 flex-1">
        {navItems.map((item) => (
          <button
            key={item.key}
            onClick={() => setActivePage(item.key)}
            className={cx(
              'w-12 h-12 rounded-lg flex items-center justify-center text-2xl transition-all duration-200',
              activePage === item.key
                ? 'bg-brand-500 text-slate-900 shadow-lg'
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/50'
            )}
            title={item.label}
          >
            {item.icon}
          </button>
        ))}
      </nav>

      {/* Bottom Icons */}
      <div className="flex flex-col gap-4 mt-auto">
        <button className="w-12 h-12 rounded-lg flex items-center justify-center text-slate-400 hover:text-slate-200 hover:bg-slate-800/50 transition-all">
          ⚙️
        </button>
        <button className="w-12 h-12 rounded-lg flex items-center justify-center text-slate-400 hover:text-slate-200 hover:bg-slate-800/50 transition-all">
          👤
        </button>
      </div>
    </div>
  );
}

export default Sidebar;
