
import React, { useState } from 'react';
import { AppTab } from './types';
import HomeView from './components/HomeView';
import PrayerView from './components/PrayerView';
import QuranView from './components/QuranView';
import TasbihView from './components/TasbihView';
import AzkarView from './components/AzkarView';
import QiblaView from './components/QiblaView';
import NamesOfAllahView from './components/NamesOfAllahView';
import ZakatView from './components/ZakatView';
import DailyTasksView from './components/DailyTasksView';
import UmmahView from './components/UmmahView';
import MosquesView from './components/MosquesView';
import LibraryView from './components/LibraryView';
import WorshipView from './components/WorshipView';
import BottomNav from './components/BottomNav';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<AppTab>(AppTab.HOME);
  const [currentSubView, setCurrentSubView] = useState<string | null>(null);

  const renderView = () => {
    if (currentSubView) {
      return (
        <div className="fixed inset-0 z-50 bg-white animate-slide-up overflow-y-auto">
          {currentSubView === 'quran' && <QuranView onBack={() => setCurrentSubView(null)} />}
          {currentSubView === 'tasbih' && <TasbihView onBack={() => setCurrentSubView(null)} />}
          {currentSubView === 'azkar' && <AzkarView onBack={() => setCurrentSubView(null)} />}
          {currentSubView === 'qibla' && <QiblaView onBack={() => setCurrentSubView(null)} />}
          {currentSubView === '99names' && <NamesOfAllahView onBack={() => setCurrentSubView(null)} />}
          {currentSubView === 'zakat' && <ZakatView onBack={() => setCurrentSubView(null)} />}
          {currentSubView === 'tasks' && <DailyTasksView onBack={() => setCurrentSubView(null)} />}
          {currentSubView === 'ummah' && <UmmahView onBack={() => setCurrentSubView(null)} />}
          {currentSubView === 'mosques' && <MosquesView onBack={() => setCurrentSubView(null)} />}
          {currentSubView === 'library' && <LibraryView onBack={() => setCurrentSubView(null)} />}
        </div>
      );
    }

    switch (activeTab) {
      case AppTab.HOME:
        return <HomeView onNavigate={(view) => setCurrentSubView(view)} />;
      case AppTab.WORSHIP:
        return <WorshipView onNavigate={(view) => setCurrentSubView(view)} />;
      case AppTab.COMMUNITY:
        return <UmmahView onBack={() => setActiveTab(AppTab.HOME)} />;
      case AppTab.LIBRARY:
        return <LibraryView onBack={() => setActiveTab(AppTab.HOME)} />;
      default:
        return <HomeView onNavigate={(view) => setCurrentSubView(view)} />;
    }
  };

  return (
    <div className="max-w-md mx-auto h-screen flex flex-col bg-[#f8fafc] overflow-hidden relative border-x border-gray-100 shadow-2xl">
      <main className="flex-1 overflow-y-auto custom-scrollbar">
        {renderView()}
      </main>
      
      {!currentSubView && (
        <BottomNav activeTab={activeTab} setActiveTab={setActiveTab} />
      )}
    </div>
  );
};

export default App;
