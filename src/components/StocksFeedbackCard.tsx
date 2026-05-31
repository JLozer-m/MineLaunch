import React from 'react';
import { ArrowUpRight, Search, Compass, Globe } from 'lucide-react';

interface DiscoverGatewayCardProps {
  onDiscoverClick: () => void;
}

export const StocksFeedbackCard: React.FC<DiscoverGatewayCardProps> = ({ onDiscoverClick }) => {
  return (
    <div 
      className="card" 
      onClick={onDiscoverClick}
      style={{ 
        cursor: 'pointer', 
        gridColumn: 'span 24',
        display: 'grid',
        gridTemplateColumns: '1.8fr 1fr',
        gap: '30px',
        alignItems: 'center',
        position: 'relative'
      }}
    >
      {/* Top-Right Redirection Shortcut Button */}
      <button 
        onClick={(e) => {
          e.stopPropagation();
          onDiscoverClick();
        }}
        style={{
          position: 'absolute',
          top: '25px',
          right: '25px',
          width: '38px',
          height: '38px',
          borderRadius: '50%',
          backgroundColor: 'var(--bg-dashboard)',
          border: 'none',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          cursor: 'pointer',
          color: 'var(--color-coral)',
          boxShadow: 'var(--shadow-card)',
          transition: 'transform 0.2s'
        }}
        className="add-profile-btn"
        title="Explore Detailed Discover Page"
      >
        <ArrowUpRight size={18} style={{ marginLeft: '1px' }} />
      </button>

      {/* Left Column: Details & Info */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <Globe size={18} color="var(--color-coral)" />
          <span className="feedback-label" style={{ margin: '0' }}>Public Server Browser</span>
        </div>
        
        <h3 className="feedback-question" style={{ margin: '0', fontSize: '1.5rem', lineHeight: '1.2' }}>
          Discover and connect to Minecraft public servers.
        </h3>
        
        <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', lineHeight: '1.4', maxWidth: '90%' }}>
          Explore featured multiplayer networks, custom MMORPGs, PvP practice duels, and vanilla worlds. Switch nodes instantly or publish your own server to our global catalog.
        </p>

        {/* Categories Row */}
        <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginTop: '5px' }}>
          {['Survival Lobbies', 'Skyblock Realms', 'KitPvP Arenas', 'Modded Pokémon'].map((tag) => (
            <span 
              key={tag}
              style={{
                fontSize: '0.75rem',
                backgroundColor: 'var(--color-coral-light)',
                color: 'var(--color-coral)',
                padding: '5px 12px',
                borderRadius: '12px',
                fontWeight: 'bold'
              }}
            >
              {tag}
            </span>
          ))}
        </div>
      </div>

      {/* Right Column: Search placeholder / Call to Action graphic */}
      <div style={{ 
        display: 'flex', 
        flexDirection: 'column', 
        justifyContent: 'center', 
        borderLeft: '1px solid rgba(0,0,0,0.05)',
        paddingLeft: '30px',
        height: '100%',
        gap: '15px'
      }}>
        {/* Mock Search input container */}
        <div style={{ 
          display: 'flex', 
          alignItems: 'center', 
          backgroundColor: 'var(--bg-dashboard)', 
          borderRadius: '20px', 
          height: '42px', 
          padding: '0 15px',
          color: 'var(--text-secondary)',
          width: '100%'
        }}>
          <Search size={14} style={{ marginRight: '10px' }} />
          <span style={{ fontSize: '0.8rem' }}>Search server hub...</span>
        </div>

        <button 
          onClick={(e) => {
            e.stopPropagation();
            onDiscoverClick();
          }}
          className="btn-wallet-enable"
          style={{ width: '100%', height: '42px', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px' }}
        >
          <Compass size={16} />
          <span>Explore Public Servers</span>
        </button>
      </div>
    </div>
  );
};
