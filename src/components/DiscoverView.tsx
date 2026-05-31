import React, { useState } from 'react';
import { Copy, Check, Users, Award } from 'lucide-react';

interface ServerDetails {
  id: string;
  name: string;
  ip: string;
  players: string;
  ping: string;
  tags: string[];
  bannerUrl: string;
  description: string;
}

interface DiscoverViewProps {
  searchQuery: string;
}

export const DiscoverView: React.FC<DiscoverViewProps> = ({ searchQuery }) => {
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [filter, setFilter] = useState<'all' | 'survival' | 'pvp' | 'games'>('all');

  const servers: ServerDetails[] = [
    {
      id: 'hypixel',
      name: 'Hypixel Network',
      ip: 'play.hypixel.net',
      players: '54,230 / 100,000',
      ping: '18ms',
      tags: ['Mini-games', 'Skyblock', 'Bedwars'],
      bannerUrl: 'https://images.unsplash.com/photo-1511512578047-dfb367046420?auto=format&fit=crop&q=80&w=640&h=320',
      description: 'The largest Minecraft server network in the world, featuring custom games like SkyWars and BedWars.'
    },
    {
      id: 'wynncraft',
      name: 'Wynncraft MMORPG',
      ip: 'play.wynncraft.com',
      players: '4,150 / 8,000',
      ping: '28ms',
      tags: ['RPG', 'Survival', 'PVE'],
      bannerUrl: 'https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?auto=format&fit=crop&q=80&w=640&h=320',
      description: 'A fully custom, massive scale MMORPG inside Minecraft. Quests, dungeons, and level systems.'
    },
    {
      id: 'pvpland',
      name: 'PvP Land Arena',
      ip: 'play.pvp.land',
      players: '1,230 / 5,000',
      ping: '12ms',
      tags: ['PvP', 'KitPvP', 'Duels'],
      bannerUrl: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&q=80&w=640&h=320',
      description: 'The ultimate practice PvP server featuring bot fights, ranked queue, and low network latency.'
    },
    {
      id: 'complex',
      name: 'Complex Pixelmon',
      ip: 'hub.mc-complex.com',
      players: '2,840 / 6,000',
      ping: '35ms',
      tags: ['Pixelmon', 'Modded', 'Survival'],
      bannerUrl: 'https://images.unsplash.com/photo-1552820728-8b83bb6b773f?auto=format&fit=crop&q=80&w=640&h=320',
      description: 'Run through Pixelmon worlds, capture Pokémon, build bases, and take on gyms with friends.'
    }
  ];

  const handleCopy = (id: string, ip: string) => {
    navigator.clipboard.writeText(ip);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const filteredServers = servers.filter(server => {
    // 1. Category filter
    let matchesTag = true;
    if (filter === 'survival') matchesTag = server.tags.includes('Survival') || server.tags.includes('RPG');
    else if (filter === 'pvp') matchesTag = server.tags.includes('PvP');
    else if (filter === 'games') matchesTag = server.tags.includes('Mini-games');

    // 2. Search query filter
    let matchesSearch = true;
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      matchesSearch = server.name.toLowerCase().includes(q) || 
                      server.ip.toLowerCase().includes(q) ||
                      server.description.toLowerCase().includes(q) ||
                      server.tags.some(tag => tag.toLowerCase().includes(q));
    }

    return matchesTag && matchesSearch;
  });

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '30px', animation: 'fade-in 0.3s ease', marginTop: '15px' }}>
      
      {/* Category selector row */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div style={{ display: 'flex', gap: '15px' }}>
          <button 
            className={`btn-filter-toggle ${filter === 'all' ? 'active-tag' : ''}`}
            onClick={() => setFilter('all')}
            style={{ 
              backgroundColor: filter === 'all' ? 'var(--color-coral)' : '#FFFFFF',
              color: filter === 'all' ? '#FFFFFF' : 'var(--text-primary)',
              border: 'none', height: '40px', borderRadius: '20px', padding: '0 20px', fontWeight: '600', cursor: 'pointer'
            }}
          >
            All Servers
          </button>
          <button 
            className={`btn-filter-toggle ${filter === 'survival' ? 'active-tag' : ''}`}
            onClick={() => setFilter('survival')}
            style={{ 
              backgroundColor: filter === 'survival' ? 'var(--color-coral)' : '#FFFFFF',
              color: filter === 'survival' ? '#FFFFFF' : 'var(--text-primary)',
              border: 'none', height: '40px', borderRadius: '20px', padding: '0 20px', fontWeight: '600', cursor: 'pointer'
            }}
          >
            Survival & RPG
          </button>
          <button 
            className={`btn-filter-toggle ${filter === 'pvp' ? 'active-tag' : ''}`}
            onClick={() => setFilter('pvp')}
            style={{ 
              backgroundColor: filter === 'pvp' ? 'var(--color-coral)' : '#FFFFFF',
              color: filter === 'pvp' ? '#FFFFFF' : 'var(--text-primary)',
              border: 'none', height: '40px', borderRadius: '20px', padding: '0 20px', fontWeight: '600', cursor: 'pointer'
            }}
          >
            PvP Practice
          </button>
          <button 
            className={`btn-filter-toggle ${filter === 'games' ? 'active-tag' : ''}`}
            onClick={() => setFilter('games')}
            style={{ 
              backgroundColor: filter === 'games' ? 'var(--color-coral)' : '#FFFFFF',
              color: filter === 'games' ? '#FFFFFF' : 'var(--text-primary)',
              border: 'none', height: '40px', borderRadius: '20px', padding: '0 20px', fontWeight: '600', cursor: 'pointer'
            }}
          >
            Mini-games
          </button>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.85rem', color: 'var(--text-secondary)', width: '200px', boxSizing: 'border-box', paddingLeft: '3px' }}>
          <Award size={16} color="var(--color-coral)" style={{ flexShrink: 0 }} />
          <span style={{ whiteSpace: 'nowrap' }}>Featured Public Server Hub</span>
        </div>
      </div>

      {/* Servers Grid */}
      <div className="discover-grid">
        {filteredServers.map((server) => (
          <div key={server.id} className="card" style={{ padding: '0', overflow: 'hidden' }}>
            <div 
              className="server-banner-card" 
              style={{ backgroundImage: `url(${server.bannerUrl})` }}
            >
              <div className="server-banner-overlay" />
              
              <div style={{ position: 'absolute', top: '15px', right: '15px', display: 'flex', gap: '8px' }}>
                <span style={{ 
                  backgroundColor: 'rgba(0,0,0,0.6)', 
                  color: '#00FF66', 
                  fontSize: '0.7rem', 
                  fontWeight: 'bold', 
                  padding: '4px 10px', 
                  borderRadius: '12px',
                  border: '1px solid rgba(0,255,102,0.3)'
                }}>
                  {server.ping}
                </span>
              </div>

              <div style={{ position: 'absolute', bottom: '15px', left: '20px', right: '20px' }}>
                <h4 style={{ color: '#FFFFFF', fontSize: '1.25rem', fontWeight: 'bold' }}>{server.name}</h4>
              </div>
            </div>

            <div className="discover-card-content">
              <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: '1.4', marginBottom: '20px', height: '50px', overflow: 'hidden' }}>
                {server.description}
              </p>

              {/* Player Count & Meta */}
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.8rem', color: 'var(--text-primary)', fontWeight: '600' }}>
                  <Users size={14} color="var(--color-coral)" />
                  <span>{server.players}</span>
                </div>
                
                {/* Copy IP Badge button */}
                <button 
                  onClick={() => handleCopy(server.id, server.ip)}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '6px',
                    border: 'none',
                    background: 'var(--bg-dashboard)',
                    color: 'var(--text-primary)',
                    padding: '6px 12px',
                    borderRadius: '12px',
                    fontSize: '0.75rem',
                    fontWeight: '600',
                    cursor: 'pointer',
                    transition: 'background-color 0.2s'
                  }}
                >
                  {copiedId === server.id ? (
                    <>
                      <Check size={12} color="#00FF66" />
                      <span style={{ color: '#00FF66' }}>Copied!</span>
                    </>
                  ) : (
                    <>
                      <Copy size={12} />
                      <span>{server.ip}</span>
                    </>
                  )}
                </button>
              </div>

              {/* Tags row */}
              <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap', marginBottom: '20px' }}>
                {server.tags.map((tag) => (
                  <span 
                    key={tag}
                    style={{
                      fontSize: '0.7rem',
                      backgroundColor: 'var(--color-coral-light)',
                      color: 'var(--color-coral)',
                      padding: '3px 8px',
                      borderRadius: '8px',
                      fontWeight: 'bold'
                    }}
                  >
                    {tag}
                  </span>
                ))}
              </div>

              {/* Action Button */}
              <button 
                onClick={() => alert(`Connecting client protocol launcher to ${server.name}...`)}
                style={{
                  width: '100%',
                  height: '40px',
                  backgroundColor: 'var(--color-coral)',
                  color: '#FFFFFF',
                  border: 'none',
                  borderRadius: '20px',
                  fontWeight: '600',
                  fontSize: '0.85rem',
                  cursor: 'pointer',
                  transition: 'background-color 0.2s'
                }}
                className="btn-wallet-enable"
              >
                Join Server
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
