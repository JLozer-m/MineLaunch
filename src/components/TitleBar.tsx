import React from 'react';
import { Minus, Square, X } from 'lucide-react';
import { getCurrentWindow } from '@tauri-apps/api/window';

export const TitleBar: React.FC = () => {
  const handleMinimize = () => {
    getCurrentWindow().minimize();
  };

  const handleMaximize = () => {
    getCurrentWindow().toggleMaximize();
  };

  const handleClose = () => {
    getCurrentWindow().close();
  };

  return (
    <>
      <div 
        data-tauri-drag-region 
        onMouseDown={() => getCurrentWindow().startDragging()}
        style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '40px', zIndex: 500, cursor: 'grab' }} 
      />
      <div className="window-controls-corner" style={{ zIndex: 1000 }}>
        <button 
          className="window-control-btn minimize-btn" 
          onClick={handleMinimize}
          title="Minimize"
        >
          <Minus size={14} />
        </button>
        <button 
          className="window-control-btn maximize-btn" 
          onClick={handleMaximize}
          title="Maximize"
        >
          <Square size={12} />
        </button>
        <button 
          className="window-control-btn close-btn" 
          onClick={handleClose}
          title="Close"
        >
          <X size={14} />
        </button>
      </div>
    </>
  );
};

