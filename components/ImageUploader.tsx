
import React, { useState, useRef } from 'react';

interface ImageUploaderProps {
  onUpload: (file: File) => void;
}

const ImageUploader: React.FC<ImageUploaderProps> = ({ onUpload }) => {
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files[0];
    if (file && file.type.startsWith('image/')) {
      onUpload(file);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      onUpload(file);
    }
  };

  return (
    <div 
      className={`
        w-full max-w-xl p-12 rounded-3xl border-2 border-dashed transition-all duration-300
        flex flex-col items-center justify-center text-center cursor-pointer
        ${isDragging 
          ? 'border-indigo-500 bg-indigo-500/10 scale-105' 
          : 'border-slate-700 bg-slate-900/50 hover:border-slate-500 hover:bg-slate-900'}
      `}
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
      onClick={() => fileInputRef.current?.click()}
    >
      <input 
        type="file" 
        ref={fileInputRef} 
        className="hidden" 
        accept="image/png, image/jpeg, image/webp"
        onChange={handleFileChange}
      />
      
      <div className="w-20 h-20 bg-slate-800 rounded-2xl flex items-center justify-center mb-6">
        <svg className="w-10 h-10 text-indigo-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
        </svg>
      </div>
      
      <h3 className="text-2xl font-bold mb-2">Drop your screenshot</h3>
      <p className="text-slate-400 text-lg mb-8">Or click to browse from your computer</p>
      
      <div className="flex gap-4 text-xs font-medium text-slate-500">
        <span className="px-2 py-1 rounded bg-slate-800 uppercase tracking-wider">PNG</span>
        <span className="px-2 py-1 rounded bg-slate-800 uppercase tracking-wider">JPG</span>
        <span className="px-2 py-1 rounded bg-slate-800 uppercase tracking-wider">WEBP</span>
      </div>
    </div>
  );
};

export default ImageUploader;
