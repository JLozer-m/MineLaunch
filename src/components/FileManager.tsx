import React, { useState } from 'react';
import { Folder, FileText, ChevronRight, ChevronDown, Archive, Settings, UploadCloud, Search } from 'lucide-react';

export type FileNode = {
  name: string;
  type: string;
  isOpen?: boolean;
  children?: FileNode[];
};

// Simple mock file structure
const initialFiles: FileNode[] = [
  { name: 'world', type: 'folder', isOpen: false, children: [
    { name: 'region', type: 'folder', isOpen: false, children: [] },
    { name: 'playerdata', type: 'folder', isOpen: false, children: [] },
    { name: 'level.dat', type: 'file' },
    { name: 'session.lock', type: 'file' }
  ]},
  { name: 'plugins', type: 'folder', isOpen: true, children: [
    { name: 'EssentialsX.jar', type: 'plugin' },
    { name: 'WorldEdit.jar', type: 'plugin' },
    { name: 'LuckPerms.jar', type: 'plugin' },
    { name: 'Vault.jar', type: 'plugin' },
    { name: 'bStats', type: 'folder', isOpen: false, children: [] }
  ]},
  { name: 'logs', type: 'folder', isOpen: false, children: [
    { name: 'latest.log', type: 'file' }
  ]},
  { name: 'server.properties', type: 'config' },
  { name: 'bukkit.yml', type: 'config' },
  { name: 'spigot.yml', type: 'config' },
  { name: 'ops.json', type: 'config' },
  { name: 'whitelist.json', type: 'config' }
];

export const FileManager: React.FC = () => {
  const [fileSystem, setFileSystem] = useState<FileNode[]>(initialFiles);
  const [selectedFile, setSelectedFile] = useState<string | null>(null);

  const toggleFolder = (folderName: string) => {
    // Very simple toggling logic for mock
    const newFs = fileSystem.map(item => {
      if (item.name === folderName && item.type === 'folder') {
        return { ...item, isOpen: !item.isOpen };
      }
      return item;
    });
    setFileSystem(newFs);
  };

  const renderIcon = (type: string, isOpen?: boolean) => {
    switch (type) {
      case 'folder': return <Folder size={16} fill={isOpen ? "var(--color-coral)" : "transparent"} color="var(--color-coral)" />;
      case 'plugin': return <Archive size={16} color="#00D2FF" />;
      case 'config': return <Settings size={16} color="#7F8082" />;
      default: return <FileText size={16} color="#7F8082" />;
    }
  };

  const renderTree = (items: any[], paddingLeft = 10) => {
    return items.map((item, idx) => (
      <div key={idx}>
        <div 
          onClick={() => {
            if (item.type === 'folder') toggleFolder(item.name);
            else setSelectedFile(item.name);
          }}
          style={{ 
            display: 'flex', 
            alignItems: 'center', 
            gap: '8px', 
            padding: `6px 10px 6px ${paddingLeft}px`, 
            cursor: 'pointer',
            backgroundColor: selectedFile === item.name ? 'rgba(224, 83, 60, 0.1)' : 'transparent',
            borderRadius: '6px',
            color: selectedFile === item.name ? 'var(--color-coral)' : 'var(--text-primary)',
            transition: 'background-color 0.1s'
          }}
          onMouseEnter={(e) => {
            if (selectedFile !== item.name) e.currentTarget.style.backgroundColor = 'rgba(0,0,0,0.03)';
          }}
          onMouseLeave={(e) => {
            if (selectedFile !== item.name) e.currentTarget.style.backgroundColor = 'transparent';
          }}
        >
          {item.type === 'folder' ? (
            item.isOpen ? <ChevronDown size={14} color="var(--text-muted)" /> : <ChevronRight size={14} color="var(--text-muted)" />
          ) : (
            <span style={{ width: '14px' }} /> // spacer
          )}
          {renderIcon(item.type, item.isOpen)}
          <span style={{ fontSize: '0.9rem', userSelect: 'none', fontWeight: item.type === 'folder' ? '500' : '400' }}>{item.name}</span>
        </div>
        {item.type === 'folder' && item.isOpen && item.children && (
          <div>
            {renderTree(item.children, paddingLeft + 24)}
          </div>
        )}
      </div>
    ));
  };

  return (
    <div className="card" style={{ marginTop: '10px' }}>
      <div className="card-header" style={{ marginBottom: '20px', borderBottom: '1px solid rgba(0,0,0,0.05)', paddingBottom: '15px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <Folder size={18} color="var(--color-coral)" />
          <span className="card-title">File Explorer (Arborescence)</span>
        </div>
        
        <div style={{ display: 'flex', gap: '10px' }}>
          <div style={{ position: 'relative' }}>
            <Search size={14} color="var(--text-muted)" style={{ position: 'absolute', left: '10px', top: '50%', transform: 'translateY(-50%)' }} />
            <input 
              type="text" 
              placeholder="Search files..." 
              style={{ padding: '6px 10px 6px 30px', borderRadius: '15px', border: '1px solid rgba(0,0,0,0.1)', fontSize: '0.8rem', width: '150px' }}
            />
          </div>
          <button style={{ backgroundColor: 'var(--color-coral)', color: 'white', border: 'none', borderRadius: '15px', padding: '0 15px', display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.85rem', fontWeight: 'bold', cursor: 'pointer' }}>
            <UploadCloud size={14} />
            Upload File
          </button>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '250px 1fr', gap: '20px', minHeight: '300px' }}>
        
        {/* Left Sidebar: File Tree */}
        <div style={{ borderRight: '1px solid rgba(0,0,0,0.05)', paddingRight: '10px', overflowY: 'auto', maxHeight: '400px' }}>
          {renderTree(fileSystem)}
        </div>

        {/* Right Main Area: File Detail / Preview */}
        <div style={{ backgroundColor: '#F8F9FA', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column', gap: '15px', color: 'var(--text-muted)' }}>
          {selectedFile ? (
            <>
              <FileText size={48} color="rgba(0,0,0,0.1)" />
              <div style={{ textAlign: 'center' }}>
                <h4 style={{ color: 'var(--text-primary)', marginBottom: '5px' }}>{selectedFile}</h4>
                <p style={{ fontSize: '0.85rem' }}>Text file preview is disabled for this file type.</p>
              </div>
            </>
          ) : (
            <>
              <Folder size={48} color="rgba(0,0,0,0.05)" />
              <p style={{ fontSize: '0.9rem' }}>Select a file from the tree to view its contents.</p>
            </>
          )}
        </div>
        
      </div>
    </div>
  );
};
