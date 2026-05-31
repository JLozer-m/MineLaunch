import React, { useState, useRef, useEffect } from 'react';
import { Play, Square, RefreshCw, Send, Terminal, Shield, FolderOpen, Puzzle } from 'lucide-react';
import { FileManager } from './FileManager';

interface Plugin {
  name: string;
  version: string;
  description: string;
  enabled: boolean;
}

interface ManagementViewProps {
  serverName: string;
  serverIp: string;
  serverRegion: string;
  initialStatus: 'online' | 'offline';
  searchQuery: string;
}

export const ManagementView: React.FC<ManagementViewProps> = ({
  serverName,
  serverIp,
  serverRegion,
  initialStatus,
  searchQuery
}) => {
  const [command, setCommand] = useState('');
  const [status, setStatus] = useState<'online' | 'offline' | 'starting' | 'stopping'>(initialStatus);
  const [consoleLogs, setConsoleLogs] = useState<string[]>([
    '[20:30:11 INFO]: Starting minecraft server version 1.20.4',
    '[20:30:14 INFO]: Loading properties',
    '[20:30:14 INFO]: Default game type: SURVIVAL',
    '[20:30:15 INFO]: Generating keypair',
    '[20:30:16 INFO]: Starting Minecraft server on 185.105.4.12:25565',
    '[20:30:17 INFO]: Preparing level "world"',
    '[20:30:20 INFO]: Preparing start region for dimension minecraft:overworld',
    '[20:30:22 INFO]: [Essentials] Loading Essentials v2.20.1',
    '[20:30:23 INFO]: [WorldEdit] Enabling WorldEdit v7.2.15',
    '[20:30:25 INFO]: Server boot completed. (Took 14.25 seconds)',
    '[20:30:30 INFO]: Player Dwayne_Tatum joined the server.'
  ]);
  
  const [plugins, setPlugins] = useState<Plugin[]>([
    { name: 'EssentialsX', version: '2.20.1', description: 'Core utility suite adding /teleport, home setups, and warps.', enabled: true },
    { name: 'WorldEdit', version: '7.2.15', description: 'In-game voxel map editor utilizing brushes and geometric selections.', enabled: true },
    { name: 'LuckPerms', version: '5.4.102', description: 'Advanced permissions group management system.', enabled: true },
    { name: 'Dynmap', version: '3.6', description: 'Renders a real-time web map of your Minecraft worlds.', enabled: false },
    { name: 'Vault', version: '1.7.3', description: 'Core economy API connectors for chest shops and banking systems.', enabled: true }
  ]);

  const terminalEndRef = useRef<HTMLDivElement>(null);

  // Auto-scroll terminal logs to the bottom
  useEffect(() => {
    if (terminalEndRef.current) {
      terminalEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [consoleLogs]);

  const handleSendCommand = (e: React.FormEvent) => {
    e.preventDefault();
    if (!command.trim()) return;

    const time = new Date().toLocaleTimeString();
    const formattedCmd = `[${time} USER]: Running command: ${command}`;
    
    // Add command to logs
    setConsoleLogs(prev => [...prev, formattedCmd]);
    
    // Mock response handler
    const rawCmd = command.toLowerCase().trim().replace('/', '');
    setTimeout(() => {
      let response = `[${time} INFO]: Command executed successfully.`;
      if (rawCmd.startsWith('op ')) {
        const player = command.split(' ')[1] || 'Player';
        response = `[${time} INFO]: Made ${player} a server operator.`;
      } else if (rawCmd === 'stop') {
        response = `[${time} WARNING]: Stopping the server in 5 seconds...`;
      } else if (rawCmd === 'list') {
        response = `[${time} INFO]: There are 1 of max 100 players online: Dwayne_Tatum`;
      } else if (rawCmd === 'help') {
        response = `[${time} INFO]: Available commands: /op, /stop, /list, /say, /save-all`;
      } else if (rawCmd.startsWith('say ')) {
        const msg = command.substring(4);
        response = `[${time} INFO]: [Server] ${msg}`;
      }
      setConsoleLogs(prev => [...prev, response]);
    }, 500);

    setCommand('');
  };

  const togglePluginByName = (name: string) => {
    const updated = plugins.map(p => {
      if (p.name === name) {
        const nextState = !p.enabled;
        const time = new Date().toLocaleTimeString();
        const log = `[${time} INFO]: Plugin ${p.name} has been ${nextState ? 'enabled' : 'disabled'}. Reload required.`;
        setConsoleLogs(prev => [...prev, log]);
        return { ...p, enabled: nextState };
      }
      return p;
    });
    setPlugins(updated);
  };

  const filteredPlugins = plugins.filter(plugin => {
    if (!searchQuery) return true;
    const q = searchQuery.toLowerCase();
    return plugin.name.toLowerCase().includes(q) || plugin.description.toLowerCase().includes(q);
  });

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '30px', animation: 'fade-in 0.3s ease' }}>
      
      {/* Top Header controls row */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '1.2rem', fontWeight: 'bold' }}>
            <Terminal size={22} color="var(--color-coral)" />
            <span>Terminal: {serverName}</span>
            <span style={{ 
              width: '8px', 
              height: '8px', 
              borderRadius: '50%', 
              backgroundColor: status === 'online' ? '#00FF66' : status === 'offline' ? '#FF3B30' : '#FF9500',
              marginLeft: '8px',
              display: 'inline-block',
              boxShadow: `0 0 8px ${status === 'online' ? '#00FF66' : status === 'offline' ? '#FF3B30' : '#FF9500'}`
            }} />
          </div>
          <span style={{ 
            backgroundColor: 'var(--color-coral-light)', 
            color: 'var(--color-coral)', 
            fontSize: '0.75rem', 
            fontWeight: 'bold', 
            padding: '4px 12px', 
            borderRadius: '12px' 
          }}>
            {serverIp} ({serverRegion})
          </span>
        </div>

        {/* Action Panel Buttons */}
        <div style={{ display: 'flex', gap: '10px' }}>
          <button 
            className="btn-filter-toggle"
            disabled={status === 'online' || status === 'starting' || status === 'stopping'}
            onClick={() => {
              setStatus('starting');
              setConsoleLogs(prev => [...prev, `[${new Date().toLocaleTimeString()} INFO]: Initiating graceful server boot sequence...`]);
              setTimeout(() => {
                setStatus('online');
                setConsoleLogs(prev => [...prev, `[${new Date().toLocaleTimeString()} INFO]: Server boot completed successfully.`]);
              }, 2000);
            }}
            style={{ display: 'flex', alignItems: 'center', gap: '8px', height: '40px', borderRadius: '20px', padding: '0 15px', fontWeight: '600', cursor: 'pointer', opacity: (status === 'online' || status === 'starting') ? 0.5 : 1 }}
          >
            <Play size={14} color="#00FF66" />
            <span>Start</span>
          </button>
          <button 
            className="btn-filter-toggle"
            disabled={status === 'offline' || status === 'starting' || status === 'stopping'}
            onClick={() => {
              setStatus('stopping');
              setConsoleLogs(prev => [...prev, `[${new Date().toLocaleTimeString()} WARNING]: Broadcast: Server shutting down...`]);
              setTimeout(() => {
                setStatus('offline');
                setConsoleLogs(prev => [...prev, `[${new Date().toLocaleTimeString()} INFO]: Server stopped.`]);
              }, 2000);
            }}
            style={{ display: 'flex', alignItems: 'center', gap: '8px', height: '40px', borderRadius: '20px', padding: '0 15px', fontWeight: '600', cursor: 'pointer', opacity: (status === 'offline' || status === 'stopping') ? 0.5 : 1 }}
          >
            <Square size={14} color="#FF3B30" />
            <span>Stop</span>
          </button>
          <button 
            className="btn-filter-toggle"
            onClick={() => {
              setConsoleLogs([]);
              alert('Terminal buffer cleared.');
            }}
            style={{ display: 'flex', alignItems: 'center', gap: '8px', height: '40px', borderRadius: '20px', padding: '0 15px', fontWeight: '600', cursor: 'pointer' }}
          >
            <RefreshCw size={14} />
            <span>Clear Buffer</span>
          </button>
        </div>
      </div>

      {/* Grid: Left Column (Terminal & Command Line), Right Column (Plugins Manager) */}
      <div style={{ display: 'grid', gridTemplateColumns: '1.4fr 1fr', gap: '30px' }}>
        
        {/* Console logs card */}
        <div className="card" style={{ display: 'flex', flexDirection: 'column' }}>
          <div className="console-terminal">
            {consoleLogs.map((log, idx) => (
              <div 
                key={idx} 
                style={{ 
                  marginBottom: '6px', 
                  color: log.includes('WARNING') ? '#FF9500' : log.includes('USER') ? '#00D2FF' : '#00FF66',
                  lineHeight: '1.4'
                }}
              >
                {log}
              </div>
            ))}
            <div ref={terminalEndRef} />
          </div>

          <form onSubmit={handleSendCommand} className="console-input-row">
            <span className="console-prompt">&gt;</span>
            <input 
              type="text" 
              placeholder="Type server command (e.g. /help, /list, /op)..." 
              className="console-text-input"
              value={command}
              onChange={(e) => setCommand(e.target.value)}
            />
            <button 
              type="submit" 
              style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--color-coral)' }}
              aria-label="Send command"
            >
              <Send size={16} />
            </button>
          </form>
        </div>

        {/* Plugins list card */}
        <div className="card">
          <div className="card-header" style={{ marginBottom: '20px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Puzzle size={18} color="var(--color-coral)" />
              <span className="card-title">Plugins Manager</span>
            </div>
            <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>
              {plugins.filter(p => p.enabled).length} Enabled
            </span>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '15px', overflowY: 'auto', maxHeight: '390px', paddingRight: '5px' }}>
            {filteredPlugins.map((plugin) => (
              <div key={plugin.name} className="plugin-card" style={{ 
                borderLeft: `4px solid ${plugin.enabled ? 'var(--color-coral)' : '#CFCFCF'}`,
                backgroundColor: plugin.enabled ? '#FFFFFF' : '#FAFAFA'
              }}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '4px', maxWidth: '80%' }}>
                  <div style={{ display: 'flex', alignItems: 'baseline', gap: '6px' }}>
                    <span style={{ fontSize: '0.85rem', fontWeight: 'bold', color: 'var(--text-primary)' }}>{plugin.name}</span>
                    <span style={{ fontSize: '0.65rem', color: 'var(--text-secondary)' }}>v{plugin.version}</span>
                  </div>
                  <span style={{ fontSize: '0.7rem', color: 'var(--text-secondary)', lineHeight: '1.3' }}>
                    {plugin.description}
                  </span>
                </div>

                {/* Styled Switch checkbox button */}
                <button
                  onClick={() => togglePluginByName(plugin.name)}
                  style={{
                    width: '38px',
                    height: '20px',
                    borderRadius: '10px',
                    backgroundColor: plugin.enabled ? 'var(--color-coral)' : '#E2E2E2',
                    border: 'none',
                    position: 'relative',
                    cursor: 'pointer',
                    transition: 'background-color 0.2s',
                    padding: '0'
                  }}
                  aria-label={`Toggle ${plugin.name}`}
                >
                  <span style={{
                    width: '16px',
                    height: '16px',
                    borderRadius: '50%',
                    backgroundColor: '#FFFFFF',
                    position: 'absolute',
                    top: '2px',
                    left: plugin.enabled ? '20px' : '2px',
                    transition: 'left 0.2s',
                    boxShadow: '0 1px 3px rgba(0,0,0,0.2)'
                  }} />
                </button>
              </div>
            ))}
          </div>
        </div>

      </div>

      {/* File Manager (Arborescence) */}
      <FileManager />

      {/* Bottom info section */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '20px' }}>
        <div className="card" style={{ padding: '20px', display: 'flex', alignItems: 'center', gap: '15px' }}>
          <Shield size={20} color="var(--color-coral)" />
          <div>
            <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', display: 'block' }}>Firewall Protection</span>
            <span style={{ fontSize: '0.9rem', fontWeight: 'bold', color: 'var(--text-primary)' }}>DDoS Filter Online</span>
          </div>
        </div>
        
        <div className="card" style={{ padding: '20px', display: 'flex', alignItems: 'center', gap: '15px' }}>
          <FolderOpen size={20} color="var(--color-coral)" />
          <div>
            <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', display: 'block' }}>World Folder Storage</span>
            <span style={{ fontSize: '0.9rem', fontWeight: 'bold', color: 'var(--text-primary)' }}>2.34 GB / 20 GB</span>
          </div>
        </div>

        <div className="card" style={{ padding: '20px', display: 'flex', alignItems: 'center', gap: '15px' }}>
          <RefreshCw size={20} color="var(--color-coral)" />
          <div>
            <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', display: 'block' }}>Automated Cloud Backups</span>
            <span style={{ fontSize: '0.9rem', fontWeight: 'bold', color: 'var(--text-primary)' }}>Every 12 Hours</span>
          </div>
        </div>
      </div>
      
    </div>
  );
};
