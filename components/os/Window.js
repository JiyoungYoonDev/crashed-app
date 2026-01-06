import React from 'react';

export const Window = ({ title, onClose, children, noPadding = false }) => {
  return (
    <div className="absolute inset-0 flex items-center justify-center z-50 pointer-events-none">
      <div className="w-[90vw] max-w-4xl h-[85vh] bg-[#c0c0c0] border-2 border-white shadow-[4px_4px_0px_rgba(0,0,0,0.5)] flex flex-col pointer-events-auto overflow-hidden">
        
        <div className="bg-[#000080] text-white px-2 py-1 flex justify-between items-center select-none shrink-0">
          <div className="font-bold font-mono text-sm tracking-wider flex items-center gap-2">
            <span>📄</span> {title}
          </div>
          <button 
            onClick={onClose}
            className="bg-[#c0c0c0] text-black w-6 h-6 flex items-center justify-center border-t-2 border-l-2 border-white border-b-2 border-r-2 border-black active:border-t-black active:border-l-black active:border-b-white active:border-r-white font-bold text-sm leading-none"
          >
            ✕
          </button>
        </div>

        <div className={`flex-1 overflow-hidden bg-white text-black ${noPadding ? 'p-0' : 'p-6 overflow-y-auto'}`}>
          {children}
        </div>
      </div>
    </div>
  );
};