import { useState, useRef } from 'react';
import { Sidebar } from './components/Sidebar';
import { Header } from './components/Header';
import { DiscoverView } from './components/DiscoverView';
import { ManagementView } from './components/ManagementView';
import { ServersView } from './components/ServersView';
import { TitleBar } from './components/TitleBar';
import { ProfileModal } from './components/ProfileModal';
import { ArrowUp } from 'lucide-react';
import './App.css';

function App() {
  const [activeView, setActiveView] = useState<'discover' | 'servers' | 'server-survival' | 'server-creative' | 'server-lobby'>('discover');
  const [searchQuery, setSearchQuery] = useState('');
  const [isProfileModalOpen, setIsProfileModalOpen] = useState(false);
  const [userProfile, setUserProfile] = useState({
    pseudo: 'Dwayne Tatum',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=256&h=256'
  });
  
  const mainPaneRef = useRef<HTMLElement>(null);
  const [showScrollTop, setShowScrollTop] = useState(false);

  const handleScroll = () => {
    if (mainPaneRef.current) {
      setShowScrollTop(mainPaneRef.current.scrollTop > 20);
    }
  };

  const scrollToTop = () => {
    if (mainPaneRef.current) {
      mainPaneRef.current.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <div className="app-container">
      <TitleBar />
      <Sidebar 
        activeView={activeView}
        setActiveView={setActiveView}
      />
      
      <main className="main-pane" ref={mainPaneRef} onScroll={handleScroll}>
        <Header 
          activeView={activeView}
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
          setIsProfileModalOpen={setIsProfileModalOpen}
          userProfile={userProfile}
        />
        
        {/* Render active view template */}
        {activeView === 'discover' && (
          <DiscoverView searchQuery={searchQuery} />
        )}

        {activeView === 'servers' && (
          <ServersView 
            setActiveView={setActiveView}
            searchQuery={searchQuery}
          />
        )}

        {activeView === 'server-survival' && (
          <ManagementView 
            serverName="SURVIVAL-01"
            serverIp="play.mc-survival.com:25565"
            serverRegion="EU-West (Germany)"
            initialStatus="online"
            searchQuery={searchQuery}
          />
        )}

        {activeView === 'server-creative' && (
          <ManagementView 
            serverName="CREATIVE-01"
            serverIp="play.mc-creative.com:25565"
            serverRegion="US-East (Virginia)"
            initialStatus="online"
            searchQuery={searchQuery}
          />
        )}

        {activeView === 'server-lobby' && (
          <ManagementView 
            serverName="LOBBY-01"
            serverIp="play.mc-lobby.com:25565"
            serverRegion="EU-West (France)"
            initialStatus="offline"
            searchQuery={searchQuery}
          />
        )}

        {/* Scroll To Top Button */}
        {showScrollTop && (
          <button
            onClick={scrollToTop}
            style={{
              position: 'fixed',
              bottom: '30px',
              right: '40px',
              width: '44px',
              height: '44px',
              borderRadius: '22px',
              backgroundColor: 'var(--color-coral)',
              color: '#FFFFFF',
              border: 'none',
              boxShadow: '0 4px 15px rgba(224, 83, 60, 0.4)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
              zIndex: 1000,
              transition: 'transform 0.2s, background-color 0.2s'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = 'translateY(-3px)';
              e.currentTarget.style.backgroundColor = '#E0533C';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'translateY(0)';
              e.currentTarget.style.backgroundColor = 'var(--color-coral)';
            }}
            title="Remonter en haut"
          >
            <ArrowUp size={20} strokeWidth={2.5} />
          </button>
        )}
      </main>

      {/* Render Profile Modal */}
      {isProfileModalOpen && (
        <ProfileModal 
          onClose={() => setIsProfileModalOpen(false)} 
          userProfile={userProfile}
          onUpdateProfile={setUserProfile}
        />
      )}
    </div>
  );
}

export default App;
