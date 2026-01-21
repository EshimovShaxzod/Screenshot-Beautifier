
import React, { useEffect, useState, useMemo } from 'react';
import { EditorSettings, ShadowType, BACKGROUND_PRESETS } from '../types';

interface CanvasPreviewProps {
  imageSrc: string;
  settings: EditorSettings;
  canvasRef: React.RefObject<HTMLCanvasElement>;
}

const CanvasPreview: React.FC<CanvasPreviewProps> = ({ imageSrc, settings, canvasRef }) => {
  const [image, setImage] = useState<HTMLImageElement | null>(null);

  // Load image once
  useEffect(() => {
    const img = new Image();
    img.src = imageSrc;
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      setImage(img);
    };
  }, [imageSrc]);

  // Redraw when settings or image change
  useEffect(() => {
    if (!image || !canvasRef.current) return;

    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const { padding, borderRadius, shadow, backgroundId } = settings;
    const bg = BACKGROUND_PRESETS.find(b => b.id === backgroundId) || BACKGROUND_PRESETS[0];

    // Calculate dimensions
    const width = image.width + padding * 2;
    const height = image.height + padding * 2;

    canvas.width = width;
    canvas.height = height;

    // 1. Draw Background
    if (bg.type === 'solid') {
      ctx.fillStyle = bg.colors[0];
      ctx.fillRect(0, 0, width, height);
    } else {
      const gradient = ctx.createLinearGradient(0, 0, width, height);
      bg.colors.forEach((color, idx) => {
        gradient.addColorStop(idx / (bg.colors.length - 1), color);
      });
      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, width, height);
    }

    // 2. Set Shadow (only if needed)
    ctx.save();
    if (shadow !== ShadowType.NONE) {
      let blur = 0, offsetX = 0, offsetY = 0, opacity = 0.3;
      switch (shadow) {
        case ShadowType.SMALL:
          blur = 20; offsetY = 10; opacity = 0.2;
          break;
        case ShadowType.MEDIUM:
          blur = 50; offsetY = 25; opacity = 0.3;
          break;
        case ShadowType.LARGE:
          blur = 100; offsetY = 50; opacity = 0.4;
          break;
      }
      ctx.shadowColor = `rgba(0,0,0,${opacity})`;
      ctx.shadowBlur = blur;
      ctx.shadowOffsetX = offsetX;
      ctx.shadowOffsetY = offsetY;
    }

    // 3. Draw Clip Path for Rounded Corners (the image container)
    const drawRoundedRect = (x: number, y: number, w: number, h: number, r: number) => {
      ctx.beginPath();
      ctx.moveTo(x + r, y);
      ctx.arcTo(x + w, y, x + w, y + h, r);
      ctx.arcTo(x + w, y + h, x, y + h, r);
      ctx.arcTo(x, y + h, x, y, r);
      ctx.arcTo(x, y, x + w, y, r);
      ctx.closePath();
    };

    // Note: We apply the shadow to the container by filling it slightly before clipping or just drawing
    // However, canvas shadows are often better applied if we draw a path and fill it.
    ctx.fillStyle = 'rgba(0,0,0,0.01)'; // invisible fill for shadow trigger
    drawRoundedRect(padding, padding, image.width, image.height, borderRadius);
    ctx.fill();

    // 4. Draw Image with Clipping
    ctx.save();
    drawRoundedRect(padding, padding, image.width, image.height, borderRadius);
    ctx.clip();
    ctx.drawImage(image, padding, padding, image.width, image.height);
    ctx.restore();

    ctx.restore(); // Restore from shadow save
  }, [image, settings, canvasRef]);

  // Memoized styles for the container to maintain aspect ratio and fit screen
  const containerStyles = useMemo(() => {
    if (!image) return {};
    const aspectRatio = image.width / image.height;
    return {
      maxWidth: '100%',
      maxHeight: 'calc(100vh - 160px)',
      boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.5)',
      borderRadius: '8px'
    };
  }, [image]);

  return (
    <div className="flex items-center justify-center w-full h-full relative group">
      {!image && (
         <div className="animate-pulse flex flex-col items-center">
            <div className="w-64 h-48 bg-slate-800 rounded-lg mb-4"></div>
            <p className="text-slate-500">Processing image...</p>
         </div>
      )}
      <canvas 
        ref={canvasRef} 
        style={containerStyles}
        className={`transition-opacity duration-500 ${image ? 'opacity-100' : 'opacity-0'}`}
      />
      {image && (
        <div className="absolute top-4 right-4 bg-black/50 backdrop-blur-md px-3 py-1.5 rounded-full text-[10px] font-bold text-white/70 uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-opacity">
          Preview
        </div>
      )}
    </div>
  );
};

export default CanvasPreview;
