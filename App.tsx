
import React, { useState, useCallback, useRef } from 'react';
import { EditorSettings, ShadowType, BACKGROUND_PRESETS } from './types';
import Header from './components/Header';
import ImageUploader from './components/ImageUploader';
import Sidebar from './components/Sidebar';
import CanvasPreview from './components/CanvasPreview';

const DEFAULT_SETTINGS: EditorSettings = {
  padding: 48,
  borderRadius: 12,
  shadow: ShadowType.MEDIUM,
  backgroundId: 'sunset',
};

const App: React.FC = () => {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [settings, setSettings] = useState<EditorSettings>(DEFAULT_SETTINGS);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const handleImageUpload = (file: File) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      setSelectedImage(e.target?.result as string);
    };
    reader.readAsDataURL(file);
  };

  const handleDownload = useCallback(() => {
    if (!canvasRef.current) return;
    const link = document.createElement('a');
    link.download = `beautified-snap-${Date.now()}.png`;
    link.href = canvasRef.current.toDataURL('image/png', 1.0);
    link.click();
  }, []);

  const reset = () => {
    setSelectedImage(null);
    setSettings(DEFAULT_SETTINGS);
  };

  return (
    <div className="flex flex-col h-screen overflow-hidden">
      <Header onReset={reset} onDownload={handleDownload} hasImage={!!selectedImage} />
      
      <main className="flex flex-1 overflow-hidden bg-slate-950">
        <div className="flex-1 flex items-center justify-center p-8 overflow-auto">
          {!selectedImage ? (
            <ImageUploader onUpload={handleImageUpload} />
          ) : (
            <div className="max-w-full max-h-full">
                <CanvasPreview 
                    imageSrc={selectedImage} 
                    settings={settings} 
                    canvasRef={canvasRef}
                />
            </div>
          )}
        </div>

        {selectedImage && (
          <Sidebar 
            settings={settings} 
            setSettings={setSettings} 
          />
        )}
      </main>
      
      {/* Mobile Overlay / Warning */}
      <div className="md:hidden fixed inset-0 bg-slate-900 flex items-center justify-center p-6 text-center z-50">
        <div>
          <h2 className="text-xl font-bold mb-2">Desktop Recommended</h2>
          <p className="text-slate-400">Please use a larger screen for the best image editing experience.</p>
        </div>
      </div>
    </div>
  );
};

export default App;
