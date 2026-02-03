import React, { useState, useEffect } from 'react';
import Sidebar from './components/Sidebar';
import LoginView from './views/LoginView';
import ExecutiveSummary from './views/ExecutiveSummary';
import InteractiveAnalytics from './views/InteractiveAnalytics';
import AutomationCenter from './views/AutomationCenter';
import AdvancedCharting from './views/AdvancedCharting';
import SettingsView from './views/SettingsView';
import DataTableView from './views/DataTableView';
import { ViewState, FinancialRecord } from './types';
import { fetchFinancialData } from './services/gasService';
import { Loader2, Bell, Search, UserCircle } from 'lucide-react';

const App: React.FC = () => {
  const [view, setView] = useState<ViewState>(ViewState.LOGIN);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [webAppUrl, setWebAppUrl] = useState('');
  const [data, setData] = useState<FinancialRecord[]>([]);
  const [loadingData, setLoadingData] = useState(false);

  // Load saved config on mount
  useEffect(() => {
    const savedUrl = localStorage.getItem('gas_webapp_url');
    if (savedUrl) setWebAppUrl(savedUrl);
    
    // Check if session exists (mock)
    const session = sessionStorage.getItem('auth_session');
    if (session) {
      setIsAuthenticated(true);
      setView(ViewState.EXECUTIVE_SUMMARY);
    }
  }, []);

  // Fetch data when URL is set and user is authenticated
  useEffect(() => {
    if (isAuthenticated && webAppUrl) {
      const loadData = async () => {
        setLoadingData(true);
        try {
          const result = await fetchFinancialData(webAppUrl);
          if (Array.isArray(result)) {
             setData(result);
          } else {
             console.error("Data format incorrect", result);
          }
        } catch (error) {
          console.error("Failed to load data", error);
        } finally {
          setLoadingData(false);
        }
      };
      loadData();
    }
  }, [isAuthenticated, webAppUrl]);

  const handleLogin = () => {
    setIsAuthenticated(true);
    sessionStorage.setItem('auth_session', 'true');
    setView(ViewState.EXECUTIVE_SUMMARY);
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    sessionStorage.removeItem('auth_session');
    setView(ViewState.LOGIN);
  };

  const handleSaveSettings = (url: string) => {
    setWebAppUrl(url);
    localStorage.setItem('gas_webapp_url', url);
  };

  const handleLocalDataUpdate = (updatedRecord: FinancialRecord) => {
    setData(prevData => prevData.map(item => 
      item.date === updatedRecord.date ? updatedRecord : item
    ));
  };

  if (!isAuthenticated) {
    return <LoginView onLogin={handleLogin} />;
  }

  const renderContent = () => {
    switch (view) {
      case ViewState.EXECUTIVE_SUMMARY:
        return <ExecutiveSummary data={data} loading={loadingData} />;
      case ViewState.TABLE:
        return (
          <DataTableView 
            data={data} 
            webAppUrl={webAppUrl} 
            onDataUpdate={handleLocalDataUpdate} 
          />
        );
      case ViewState.ANALYTICS:
        return <InteractiveAnalytics data={data} />;
      case ViewState.AUTOMATION:
        return <AutomationCenter webAppUrl={webAppUrl} />;
      case ViewState.ADVANCED_CHARTS:
        return <AdvancedCharting data={data} />;
      case ViewState.SETTINGS:
        return <SettingsView currentUrl={webAppUrl} onSave={handleSaveSettings} />;
      default:
        return <ExecutiveSummary data={data} loading={loadingData} />;
    }
  };

  const getPageTitle = () => {
      switch (view) {
          case ViewState.EXECUTIVE_SUMMARY: return 'Tổng Quan Thị Trường';
          case ViewState.TABLE: return 'Dữ Liệu Nguồn';
          case ViewState.ANALYTICS: return 'Phân Tích Xu Hướng';
          case ViewState.AUTOMATION: return 'Automation Center';
          case ViewState.ADVANCED_CHARTS: return 'Visualizer Pro';
          case ViewState.SETTINGS: return 'Cấu Hình Hệ Thống';
          default: return 'Dashboard';
      }
  }

  return (
    <div className="flex h-screen bg-[#f1f5f9] overflow-hidden font-sans">
      <Sidebar 
        currentView={view} 
        onChangeView={setView} 
        onLogout={handleLogout} 
      />
      
      <main className="flex-1 flex flex-col h-screen overflow-hidden relative">
        {/* Modern Header with Blur */}
        <header className="bg-white/80 backdrop-blur-md sticky top-0 z-30 border-b border-slate-200/60 h-20 px-8 flex items-center justify-between transition-all">
           <div className="flex flex-col">
                <h1 className="text-xl font-bold text-slate-800 tracking-tight">
                    {getPageTitle()}
                </h1>
                <span className="text-xs text-slate-500 font-medium">Chào mừng trở lại, Admin</span>
           </div>
           
           <div className="flex items-center space-x-6">
                {/* Search Bar */}
                <div className="hidden md:flex items-center bg-slate-100 rounded-full px-4 py-2 border border-slate-200 focus-within:ring-2 focus-within:ring-emerald-500/20 focus-within:border-emerald-500 transition-all">
                    <Search className="w-4 h-4 text-slate-400" />
                    <input type="text" placeholder="Tìm kiếm nhanh..." className="bg-transparent border-none outline-none text-sm ml-2 w-48 text-slate-600 placeholder-slate-400" />
                </div>

                <div className="h-6 w-px bg-slate-200 mx-2"></div>

                {loadingData ? (
                    <div className="flex items-center text-emerald-600 text-xs bg-emerald-50 px-3 py-1.5 rounded-full border border-emerald-100 animate-pulse">
                        <Loader2 className="w-3.5 h-3.5 mr-2 animate-spin" />
                        Đồng bộ dữ liệu...
                    </div>
                ) : (
                    <button className="relative p-2 text-slate-500 hover:bg-slate-100 rounded-full transition-colors">
                        <Bell className="w-5 h-5" />
                        <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
                    </button>
                )}
                
                <div className="flex items-center space-x-3 cursor-pointer p-1.5 pr-3 hover:bg-slate-100 rounded-full transition-all">
                    <div className="w-8 h-8 rounded-full bg-gradient-to-r from-emerald-500 to-cyan-500 flex items-center justify-center text-white shadow-sm">
                        <UserCircle className="w-5 h-5" />
                    </div>
                    <span className="text-sm font-semibold text-slate-700 hidden lg:block">Admin User</span>
                </div>
           </div>
        </header>

        <div className="flex-1 overflow-auto p-6 md:p-8 custom-scrollbar">
            <div className="max-w-7xl mx-auto">
                {renderContent()}
            </div>
        </div>
      </main>
    </div>
  );
};

export default App;