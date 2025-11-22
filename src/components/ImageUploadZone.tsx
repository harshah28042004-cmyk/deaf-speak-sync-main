import { useCallback, useRef, useState } from 'react';
import { Upload, Camera, X } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface ImageUploadZoneProps {
  onImageUpload: (file: File | string) => void;
  isLoading: boolean;
  uploadedImage: string;
  onClear: () => void;
  canvasRef: React.RefObject<HTMLCanvasElement>;
}

export const ImageUploadZone = ({
  onImageUpload,
  isLoading,
  uploadedImage,
  onClear,
  canvasRef,
}: ImageUploadZoneProps) => {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [isDragging, setIsDragging] = useState(false);

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  }, []);

  const handleDragLeave = useCallback(() => {
    setIsDragging(false);
  }, []);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);

    const file = e.dataTransfer.files[0];
    if (file && (file.type.startsWith('image/') || file.type.startsWith('video/'))) {
      onImageUpload(file);
    }
  }, [onImageUpload]);

  const handleFileSelect = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      // Check if it's an image or video
      if (file.type.startsWith('image/') || file.type.startsWith('video/')) {
        onImageUpload(file);
      }
    }
  }, [onImageUpload]);



  const handlePaste = useCallback((e: React.ClipboardEvent) => {
    const items = e.clipboardData.items;
    for (let i = 0; i < items.length; i++) {
      if (items[i].type.indexOf('image') !== -1) {
        const file = items[i].getAsFile();
        if (file) {
          onImageUpload(file);
        }
      }
    }
  }, [onImageUpload]);

  return (
    <div className="relative w-full max-w-4xl mx-auto">
      <div className="relative aspect-video bg-white dark:bg-slate-800 rounded-xl overflow-hidden border border-slate-200 dark:border-slate-700 shadow-lg">
        {/* Canvas for hand landmarks */}
        <canvas
          ref={canvasRef}
          className="absolute inset-0 w-full h-full object-contain z-10 pointer-events-none"
        />

        {uploadedImage && (
          <>
            <img
              src={uploadedImage}
              alt="Uploaded"
              className="absolute inset-0 w-full h-full object-contain"
            />
            <Button
              onClick={onClear}
              size="icon"
              variant="destructive"
              className="absolute top-4 right-4 z-20 rounded-full"
            >
              <X className="w-5 h-5" />
            </Button>
          </>
        )}

        {!uploadedImage && (
          <div
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onDrop={handleDrop}
            onPaste={handlePaste}
            tabIndex={0}
            className={`absolute inset-0 flex flex-col items-center justify-center gap-6 transition-all duration-200 cursor-pointer ${
              isDragging ? 'bg-blue-50 dark:bg-blue-900/20' : 'bg-slate-50 dark:bg-slate-800'
            }`}
            onClick={() => fileInputRef.current?.click()}
          >
            {isLoading ? (
              <div className="flex flex-col items-center gap-4">
                <div className="relative w-16 h-16">
                  <div className="absolute inset-0 rounded-full border-4 border-blue-500 border-t-transparent animate-spin"></div>
                </div>
                <p className="text-slate-900 dark:text-white font-semibold">Processing image...</p>
                <p className="text-slate-600 dark:text-slate-400 text-sm">Detecting hand gestures</p>
              </div>
            ) : (
              <div className="flex flex-col items-center gap-4 p-8">
                <div className="w-20 h-20 rounded-full bg-blue-100 dark:bg-blue-900/50 flex items-center justify-center">
                  <Upload className="w-10 h-10 text-blue-600 dark:text-blue-400" />
                </div>

                <div className="text-center space-y-2">
                  <p className="text-xl font-bold text-slate-900 dark:text-white">
                    {isDragging ? 'Drop your image here!' : 'Upload Sign Language Image'}
                  </p>
                  <p className="text-slate-600 dark:text-slate-400">
                    Drag & drop, paste (Ctrl+V), or click to browse
                  </p>
                </div>

                <div className="flex gap-4 mt-4">
                  <Button
                    onClick={(e) => {
                      e.stopPropagation();
                      fileInputRef.current?.click();
                    }}
                    size="lg"
                  >
                    <Upload className="w-5 h-5 mr-2" />
                    Choose File
                  </Button>

                </div>

                <p className="text-xs text-slate-500 dark:text-slate-500 mt-2">
                  Supported: JPG, PNG, WEBP, MP4, MOV, WEBM
                </p>
              </div>
            )}
          </div>
        )}

        <input
          ref={fileInputRef}
          type="file"
          accept="image/*,video/*"
          onChange={handleFileSelect}
          className="hidden"
        />
      </div>
    </div>
  );
};
