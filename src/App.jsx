import { useState } from 'react';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import DashboardPage from './pages/DashboardPage';
import SimulationPage from './pages/SimulationPage';
import ChatPage from './pages/ChatPage';

function App() {
  const [activePage, setActivePage] = useState('dashboard');
  const [timePeriod, setTimePeriod] = useState('weekly');
  const [notifications, setNotifications] = useState([]);

  const handleTimePeriodChange = (period) => {
    setTimePeriod(period);
  };

  const handleNotificationDismiss = (notificationId) => {
    setNotifications(notifications.filter(n => n.id !== notificationId));
  };

  const renderPage = () => {
    if (activePage === 'simulation') return <SimulationPage />;
    if (activePage === 'chat') return <ChatPage />;
    return <DashboardPage 
      onNotificationsChange={setNotifications}
      timePeriod={timePeriod}
    />;
  };

  return (
    <div className="min-h-screen bg-slate-950">
      <Sidebar activePage={activePage} setActivePage={setActivePage} />
      
      <div className="ml-20 flex flex-col">
        <Header 
          onTimePeriodChange={handleTimePeriodChange}
          notifications={notifications}
          onNotificationDismiss={handleNotificationDismiss}
        />
        
        <main className="flex-1 overflow-auto">
          <div className="p-8">
            {renderPage()}
          </div>
        </main>
      </div>
    </div>
  );
}

export default App;
