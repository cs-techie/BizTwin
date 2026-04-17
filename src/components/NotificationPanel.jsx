import { useEffect } from 'react';

function NotificationPanel({ notifications, onDismiss, onClose }) {
  // Close on escape key
  useEffect(() => {
    const handleEscape = (e) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    
    window.addEventListener('keydown', handleEscape);
    return () => window.removeEventListener('keydown', handleEscape);
  }, [onClose]);

  const getNotificationIcon = (type) => {
    switch (type) {
      case 'restock':
        return '📦';
      case 'completion':
        return '✅';
      case 'low_stock':
        return '⚠️';
      case 'alert':
        return '🔴';
      default:
        return '📢';
    }
  };

  const getNotificationColor = (type) => {
    switch (type) {
      case 'restock':
        return 'border-blue-500/30 bg-blue-500/10';
      case 'completion':
        return 'border-green-500/30 bg-green-500/10';
      case 'low_stock':
        return 'border-orange-500/30 bg-orange-500/10';
      case 'alert':
        return 'border-red-500/30 bg-red-500/10';
      default:
        return 'border-slate-500/30 bg-slate-500/10';
    }
  };

  const getTextColor = (type) => {
    switch (type) {
      case 'restock':
        return 'text-blue-300';
      case 'completion':
        return 'text-green-300';
      case 'low_stock':
        return 'text-orange-300';
      case 'alert':
        return 'text-red-300';
      default:
        return 'text-slate-300';
    }
  };

  return (
    <div className="absolute right-0 top-12 w-96 bg-slate-900/95 border border-white/20 rounded-xl shadow-2xl z-50 max-h-96 overflow-hidden flex flex-col">
      {/* Header */}
      <div className="border-b border-white/10 px-4 py-3 flex items-center justify-between bg-slate-900/50">
        <h3 className="text-sm font-semibold text-white">Notifications</h3>
        <button
          onClick={onClose}
          className="text-slate-400 hover:text-white transition text-lg"
        >
          ✕
        </button>
      </div>

      {/* Notifications List */}
      <div className="overflow-y-auto flex-1">
        {notifications.length === 0 ? (
          <div className="px-4 py-8 text-center text-slate-400">
            <p className="text-sm">No notifications yet</p>
          </div>
        ) : (
          <div className="divide-y divide-white/5">
            {notifications.map((notification) => (
              <div
                key={notification.id}
                className={`p-4 border-l-4 ${getNotificationColor(notification.type)} cursor-pointer hover:bg-white/5 transition`}
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-start gap-3 flex-1">
                    <span className="text-xl mt-0.5 flex-shrink-0">
                      {getNotificationIcon(notification.type)}
                    </span>
                    <div className="flex-1 min-w-0">
                      <p className={`text-sm font-semibold ${getTextColor(notification.type)}`}>
                        {notification.title}
                      </p>
                      <p className="text-xs text-slate-400 mt-1">{notification.message}</p>
                      <p className="text-xs text-slate-500 mt-2">
                        {new Date(notification.timestamp).toLocaleTimeString()}
                      </p>
                    </div>
                  </div>
                  <button
                    onClick={() => onDismiss(notification.id)}
                    className="text-slate-500 hover:text-red-400 transition flex-shrink-0 mt-0.5"
                  >
                    ✕
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Footer */}
      {notifications.length > 0 && (
        <div className="border-t border-white/10 px-4 py-2 bg-slate-900/50">
          <button
            onClick={() => {
              notifications.forEach(n => onDismiss(n.id));
            }}
            className="text-xs text-slate-400 hover:text-white transition font-medium"
          >
            Clear All
          </button>
        </div>
      )}
    </div>
  );
}

export default NotificationPanel;
