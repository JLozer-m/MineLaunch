import React, { useState } from 'react';
import { Search, LogOut, User } from 'lucide-react';

interface HeaderProps {
  activeView: string;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  setIsProfileModalOpen: (isOpen: boolean) => void;
  userProfile: { pseudo: string; avatar: string };
}

export const Header: React.FC<HeaderProps> = ({
  activeView,
  searchQuery,
  setSearchQuery,
  setIsProfileModalOpen,
  userProfile
}) => {
  const [dropdownOpen, setDropdownOpen] = useState(false);

  let placeholderText = "Search...";
  if (activeView === 'discover') {
    placeholderText = "Search public servers...";
  } else if (activeView === 'servers') {
    placeholderText = "Search your servers...";
  } else {
    placeholderText = "Search server plugins...";
  }

  return (
    <header className="header-row" style={{ minHeight: '50px' }}>
      <div style={{ width: '200px' }}></div> {/* Empty space to keep search centered */}
      <div className="search-container">
        <button className="search-icon-btn" aria-label="Search">
          <Search size={18} />
        </button>
        <input 
          type="text" 
          placeholder={placeholderText} 
          className="search-input" 
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
      </div>

      <div className="header-right">
        <div style={{ position: 'relative' }}>
          <button 
            className="profile-card" 
            onClick={() => setDropdownOpen(!dropdownOpen)}
            style={{ 
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'flex-start',
              width: '200px',
              padding: '6px', 
              paddingRight: '16px', 
              borderRadius: dropdownOpen ? '24px 24px 0 0' : '40px', 
              backgroundColor: '#FFFFFF', 
              border: '1px solid rgba(0,0,0,0.06)',
              borderBottomColor: dropdownOpen ? '#FFFFFF' : 'rgba(0,0,0,0.06)',
              boxShadow: dropdownOpen ? '0 -4px 20px rgba(0,0,0,0.03)' : '0 2px 10px rgba(0,0,0,0.02)',
              transition: 'all 0.2s',
              boxSizing: 'border-box'
            }}
          >
            <img 
              src={userProfile.avatar} 
              alt={userProfile.pseudo} 
              className="profile-avatar"
              style={{ width: '36px', height: '36px', borderRadius: '18px', objectFit: 'cover' }}
            />
            <span className="profile-name" style={{ fontWeight: '600', marginLeft: '10px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{userProfile.pseudo}</span>
          </button>

          {dropdownOpen && (
            <div style={{
              position: 'absolute',
              top: '100%',
              left: '50%',
              transform: 'translateX(-50%)',
              marginTop: '0px',
              backgroundColor: '#FFFFFF',
              border: '1px solid rgba(0,0,0,0.06)',
              borderTop: 'none',
              borderRadius: '0 0 24px 24px',
              boxShadow: '0 20px 40px rgba(0,0,0,0.08)',
              width: '200px',
              zIndex: 100,
              padding: '8px',
              display: 'flex',
              flexDirection: 'column',
              gap: '4px'
            }}>
              <button 
                onClick={() => { setDropdownOpen(false); setIsProfileModalOpen(true); }}
                style={{ width: '100%', display: 'flex', alignItems: 'center', gap: '12px', padding: '10px 14px', border: 'none', background: 'transparent', cursor: 'pointer', color: 'var(--text-primary)', borderRadius: '10px' }}
                onMouseEnter={(e) => { e.currentTarget.style.backgroundColor = 'rgba(0,0,0,0.04)'; e.currentTarget.style.color = '#000000'; }}
                onMouseLeave={(e) => { e.currentTarget.style.backgroundColor = 'transparent'; e.currentTarget.style.color = 'var(--text-primary)'; }}
              >
                <User size={18} color="var(--text-secondary)" />
                <span style={{ fontSize: '0.9rem', fontWeight: '600' }}>Votre profil</span>
              </button>
              
              <div style={{ height: '1px', backgroundColor: 'rgba(0,0,0,0.06)', margin: '4px 8px' }} />
              
              <button 
                onClick={() => { setDropdownOpen(false); alert('Logging out...'); }}
                style={{ width: '100%', display: 'flex', alignItems: 'center', gap: '12px', padding: '10px 14px', border: 'none', background: 'transparent', cursor: 'pointer', color: 'var(--color-coral)', borderRadius: '10px' }}
                onMouseEnter={(e) => { e.currentTarget.style.backgroundColor = 'rgba(224, 83, 60, 0.08)'; }}
                onMouseLeave={(e) => { e.currentTarget.style.backgroundColor = 'transparent'; }}
              >
                <LogOut size={18} />
                <span style={{ fontSize: '0.9rem', fontWeight: '600' }}>Se déconnecter</span>
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};
