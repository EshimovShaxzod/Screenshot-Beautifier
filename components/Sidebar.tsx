
import React from 'react';
import { EditorSettings, ShadowType, BACKGROUND_PRESETS } from '../types';

interface SidebarProps {
  settings: EditorSettings;
  setSettings: React.Dispatch<React.SetStateAction<EditorSettings>>;
}

const Sidebar: React.FC<SidebarProps> = ({ settings, setSettings }) => {
  const update = (key: keyof EditorSettings, value: any) => {
    setSettings(prev => ({ ...prev, [key]: value }));
  };

  const paddingOptions = [24, 48, 64, 96];
  const radiusOptions = [0, 8, 16, 24, 32];
  const shadowOptions = [
    { label: 'Off', value: ShadowType.NONE },
    { label: 'S', value: ShadowType.SMALL },
    { label: 'M', value: ShadowType.MEDIUM },
    { label: 'L', value: ShadowType.LARGE },
  ];

  return (
    <aside className="w-72 bg-slate-900 border-l border-slate-800 flex flex-col shrink-0 overflow-y-auto">
      <div className="p-6 border-b border-slate-800">
        <h2 className="text-sm font-semibold uppercase tracking-wider text-slate-500 mb-6">Styling</h2>
        
        {/* Padding */}
        <div className="mb-8">
          <label className="text-sm font-medium block mb-3">Padding</label>
          <div className="grid grid-cols-4 gap-2">
            {paddingOptions.map(p => (
              <button
                key={p}
                onClick={() => update('padding', p)}
                className={`py-2 text-xs rounded-lg transition-all border ${
                  settings.padding === p 
                    ? 'bg-indigo-600 border-indigo-400 font-bold' 
                    : 'bg-slate-800 border-slate-700 hover:border-slate-500 text-slate-400'
                }`}
              >
                {p}
              </button>
            ))}
          </div>
        </div>

        {/* Border Radius */}
        <div className="mb-8">
          <label className="text-sm font-medium block mb-3">Corner Radius</label>
          <div className="grid grid-cols-5 gap-2">
            {radiusOptions.map(r => (
              <button
                key={r}
                onClick={() => update('borderRadius', r)}
                className={`py-2 text-xs rounded-lg transition-all border ${
                  settings.borderRadius === r 
                    ? 'bg-indigo-600 border-indigo-400 font-bold' 
                    : 'bg-slate-800 border-slate-700 hover:border-slate-500 text-slate-400'
                }`}
              >
                {r}
              </button>
            ))}
          </div>
        </div>

        {/* Shadow */}
        <div className="mb-8">
          <label className="text-sm font-medium block mb-3">Shadow</label>
          <div className="grid grid-cols-4 gap-2">
            {shadowOptions.map(s => (
              <button
                key={s.value}
                onClick={() => update('shadow', s.value)}
                className={`py-2 text-xs rounded-lg transition-all border ${
                  settings.shadow === s.value 
                    ? 'bg-indigo-600 border-indigo-400 font-bold' 
                    : 'bg-slate-800 border-slate-700 hover:border-slate-500 text-slate-400'
                }`}
              >
                {s.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="p-6">
        <h2 className="text-sm font-semibold uppercase tracking-wider text-slate-500 mb-6">Background</h2>
        
        <div className="grid grid-cols-4 gap-3">
          {BACKGROUND_PRESETS.map(bg => (
            <button
              key={bg.id}
              onClick={() => update('backgroundId', bg.id)}
              className={`group relative w-full aspect-square rounded-xl overflow-hidden transition-all border-2 ${
                settings.backgroundId === bg.id 
                  ? 'border-indigo-500 scale-105 ring-2 ring-indigo-500/20' 
                  : 'border-transparent hover:border-slate-600'
              }`}
              title={bg.name}
            >
              <div 
                className="w-full h-full"
                style={{ 
                  background: bg.type === 'solid' 
                    ? bg.colors[0] 
                    : `linear-gradient(135deg, ${bg.colors.join(', ')})` 
                }}
              />
              {settings.backgroundId === bg.id && (
                <div className="absolute inset-0 flex items-center justify-center bg-black/20">
                  <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                </div>
              )}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-auto p-6 text-center">
        <p className="text-[10px] text-slate-500 leading-relaxed">
          High-resolution PNG export.<br/>Designed for Portfolios & Presentations.
        </p>
      </div>
    </aside>
  );
};

export default Sidebar;
