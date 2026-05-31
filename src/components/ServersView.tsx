import React from 'react';
import { Server, Plus, HardDrive, Cpu, Activity, Shield } from 'lucide-react';

interface ManagedServer {
  id: string;
  name: string;
  ip: string;
  status: 'online' | 'offline' | 'starting';
  region: string;
  ram: string;
  cpu: string;
  viewKey: string;
  bannerUrl: string;
}

interface ServersViewProps {
  setActiveView: (view: any) => void;
  searchQuery: string;
}

export const ServersView: React.FC<ServersViewProps> = ({ setActiveView, searchQuery }) => {
  const managedServers: ManagedServer[] = [
    {
      id: 'survival',
      name: 'SURVIVAL-01',
      ip: 'play.mc-survival.com:25565',
      status: 'online',
      region: 'EU-West (Germany)',
      ram: '4.2GB / 8GB',
      cpu: '24%',
      viewKey: 'server-survival',
      bannerUrl: '/images/server_survival_bg.png'
    },
    {
      id: 'creative',
      name: 'CREATIVE-01',
      ip: 'play.mc-creative.com:25565',
      status: 'online',
      region: 'US-East (Virginia)',
      ram: '2.1GB / 4GB',
      cpu: '12%',
      viewKey: 'server-creative',
      bannerUrl: '/images/server_creative_bg.png'
    },
    {
      id: 'lobby',
      name: 'LOBBY-01',
      ip: 'play.mc-lobby.com:25565',
      status: 'offline',
      region: 'EU-West (France)',
      ram: '0GB / 2GB',
      cpu: '0%',
      viewKey: 'server-lobby',
      bannerUrl: '/images/server_lobby_minas.png'
    }
  ];

  const filteredServers = managedServers.filter(server => {
    if (!searchQuery) return true;
    const q = searchQuery.toLowerCase();
    return server.name.toLowerCase().includes(q) || server.ip.toLowerCase().includes(q);
  });

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '30px', animation: 'fade-in 0.3s ease', marginTop: '15px' }}>
      
      {/* Title & Action Row */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <h2 style={{ fontSize: '1.5rem', fontWeight: 'bold', color: 'var(--text-primary)', marginBottom: '4px' }}>
            Managed Instances
          </h2>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
            View and manage all your deployed Minecraft servers.
          </p>
        </div>
        
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.85rem', color: 'var(--text-secondary)', width: '200px', boxSizing: 'border-box', paddingLeft: '42px' }}>
          <Shield size={16} color="var(--color-coral)" style={{ flexShrink: 0 }} />
          <span style={{ whiteSpace: 'nowrap' }}>Private Server Hub</span>
        </div>
      </div>

      <div className="discover-grid">
        {/* Create Server Card */}
        <div 
          className="card" 
          style={{ 
            display: 'flex', 
            flexDirection: 'column', 
            alignItems: 'center', 
            justifyContent: 'center',
            padding: '40px',
            border: '2px dashed rgba(0,0,0,0.1)',
            background: 'transparent',
            boxShadow: 'none',
            cursor: 'pointer',
            transition: 'all 0.2s ease',
            minHeight: '280px'
          }}
          onClick={() => alert('Opening Create Server wizard...')}
          onMouseEnter={(e) => {
            e.currentTarget.style.borderColor = 'var(--color-coral)';
            e.currentTarget.style.backgroundColor = 'rgba(224, 83, 60, 0.02)';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.borderColor = 'rgba(0,0,0,0.1)';
            e.currentTarget.style.backgroundColor = 'transparent';
          }}
        >
          <div style={{
            width: '60px',
            height: '60px',
            borderRadius: '30px',
            backgroundColor: 'var(--color-coral-light)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            marginBottom: '20px'
          }}>
            <Plus size={30} color="var(--color-coral)" />
          </div>
          <h3 style={{ fontSize: '1.2rem', fontWeight: 'bold', color: 'var(--text-primary)', marginBottom: '8px' }}>
            Deploy New Server
          </h3>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', textAlign: 'center' }}>
            Create a new Minecraft instance with custom resources.
          </p>
        </div>

        {/* Server Cards */}
        {filteredServers.map((server) => (
          <div 
            key={server.id} 
            className="card" 
            style={{ 
              padding: '0', 
              overflow: 'hidden', 
              display: 'flex', 
              flexDirection: 'column',
              cursor: 'pointer',
              transition: 'transform 0.2s, box-shadow 0.2s'
            }}
            onClick={() => setActiveView(server.viewKey)}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = 'translateY(-4px)';
              e.currentTarget.style.boxShadow = 'var(--shadow-hover)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'translateY(0)';
              e.currentTarget.style.boxShadow = 'var(--shadow-card)';
            }}
          >
            {/* Header Block */}
            <div 
              className="server-banner-card" 
              style={{ backgroundImage: `url(${server.bannerUrl})`, height: '120px' }}
            >
              <div className="server-banner-overlay" />
              
              <div style={{ position: 'absolute', top: '15px', right: '15px', display: 'flex', gap: '8px' }}>
                <span style={{ 
                  backgroundColor: server.status === 'online' ? 'rgba(76, 175, 80, 0.8)' : 'rgba(224, 83, 60, 0.8)', 
                  color: '#FFFFFF', 
                  fontSize: '0.7rem', 
                  fontWeight: 'bold', 
                  padding: '4px 10px', 
                  borderRadius: '12px',
                  textTransform: 'uppercase',
                  border: server.status === 'online' ? '1px solid rgba(76, 175, 80, 0.3)' : '1px solid rgba(224, 83, 60, 0.3)'
                }}>
                  {server.status}
                </span>
              </div>

              <div style={{ position: 'absolute', bottom: '15px', left: '20px', right: '20px', display: 'flex', alignItems: 'center', gap: '12px' }}>
                <div style={{ 
                  padding: '8px', 
                  borderRadius: '10px', 
                  backgroundColor: 'rgba(255, 255, 255, 0.1)',
                  backdropFilter: 'blur(5px)',
                  border: '1px solid rgba(255, 255, 255, 0.2)'
                }}>
                  <Server size={20} color="#FFFFFF" />
                </div>
                <div>
                  <h3 style={{ fontSize: '1.25rem', fontWeight: 'bold', color: '#FFFFFF', margin: 0 }}>
                    {server.name}
                  </h3>
                  <div style={{ fontSize: '0.75rem', color: 'rgba(255,255,255,0.8)', marginTop: '2px' }}>
                    {server.ip}
                  </div>
                </div>
              </div>
            </div>

            {/* Stats Block */}
            <div style={{ padding: '25px', display: 'flex', flexDirection: 'column', gap: '15px', flexGrow: 1 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <HardDrive size={16} color="var(--text-muted)" />
                  <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', fontWeight: '500' }}>RAM Usage</span>
                </div>
                <span style={{ fontSize: '0.85rem', fontWeight: 'bold', color: 'var(--text-primary)' }}>{server.ram}</span>
              </div>

              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <Cpu size={16} color="var(--text-muted)" />
                  <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', fontWeight: '500' }}>CPU Load</span>
                </div>
                <span style={{ fontSize: '0.85rem', fontWeight: 'bold', color: 'var(--text-primary)' }}>{server.cpu}</span>
              </div>
              
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <Activity size={16} color="var(--text-muted)" />
                  <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', fontWeight: '500' }}>Node Region</span>
                </div>
                <span style={{ fontSize: '0.85rem', fontWeight: 'bold', color: 'var(--text-primary)' }}>{server.region}</span>
              </div>
            </div>

            {/* Footer Action */}
            <div style={{ padding: '15px 25px', backgroundColor: 'rgba(0,0,0,0.01)', borderTop: '1px solid rgba(0,0,0,0.03)' }}>
              <span style={{ fontSize: '0.8rem', color: 'var(--color-coral)', fontWeight: '600' }}>
                Manage instance &rarr;
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
