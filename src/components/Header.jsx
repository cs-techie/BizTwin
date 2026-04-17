import { useState } from 'react';
import NotificationPanel from './NotificationPanel';

function Header({ onTimePeriodChange, notifications, onNotificationDismiss }) {
  const [timePeriod, setTimePeriod] = useState('weekly');
  const [showNotifications, setShowNotifications] = useState(false);

  const handlePeriodChange = (period) => {
    setTimePeriod(period);
    onTimePeriodChange(period);
  };

  const unreadCount = notifications.filter(n => !n.read).length;

  return (
    <div className="bg-slate-900/50 border-b border-white/10 px-8 py-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <h1 className="text-2xl font-bold text-white">Overview</h1>
          <div className="flex gap-2">
            <button 
              onClick={() => handlePeriodChange('weekly')}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition ${
                timePeriod === 'weekly'
                  ? 'bg-brand-500/20 text-brand-300 border border-brand-500/30'
                  : 'text-slate-400 hover:bg-slate-800/50 border border-transparent'
              }`}
            >
              📅 Weekly
            </button>
            <button 
              onClick={() => handlePeriodChange('daily')}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition ${
                timePeriod === 'daily'
                  ? 'bg-brand-500/20 text-brand-300 border border-brand-500/30'
                  : 'text-slate-400 hover:bg-slate-800/50 border border-transparent'
              }`}
            >
              📆 Daily
            </button>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <div className="relative">
            <input
              type="text"
              placeholder="Search products..."
              className="bg-slate-800/50 border border-white/10 rounded-lg px-4 py-2 text-sm text-slate-300 placeholder:text-slate-500 focus:outline-none focus:border-brand-500/50 w-64"
            />
            <span className="absolute right-3 top-2.5 text-slate-500">🔍</span>
          </div>

          <div className="relative">
            <button 
              onClick={() => setShowNotifications(!showNotifications)}
              className="relative w-10 h-10 rounded-lg bg-slate-800/50 hover:bg-slate-700 border border-white/10 flex items-center justify-center text-slate-400 transition hover:text-white"
            >
              🔔
              {unreadCount > 0 && (
                <span className="absolute top-1 right-1 w-5 h-5 bg-red-500 text-white text-xs font-bold rounded-full flex items-center justify-center">
                  {unreadCount}
                </span>
              )}
            </button>
            
            {showNotifications && (
              <NotificationPanel 
                notifications={notifications}
                onDismiss={onNotificationDismiss}
                onClose={() => setShowNotifications(false)}
              />
            )}
          </div>

          <div className="flex items-center gap-3 pl-4 border-l border-white/10">
            <div className="text-right">
              <p className="text-sm font-medium text-white">Emma Paron</p>
              <p className="text-xs text-slate-400">emma.paris@gmail.com</p>
            </div>
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-brand-400 to-brand-600 flex items-center justify-center text-white text-sm font-bold">
              EP
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Header;
