import { DetectedGesture } from '@/hooks/useSignLanguageDetection';
import { Volume2 } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface DetectionDisplayProps {
  gesture: DetectedGesture | null;
  translations?: { language: string; text: string; code: string }[];
  onSpeak?: (text: string, code: string) => void;
}

export const DetectionDisplay = ({ gesture, translations, onSpeak }: DetectionDisplayProps) => {
  const getConfidenceColor = (confidence: number) => {
    if (confidence >= 0.8) return 'text-green-600 dark:text-green-400';
    if (confidence >= 0.6) return 'text-slate-900 dark:text-white';
    return 'text-slate-500 dark:text-slate-400';
  };

  return (
    <div className="w-full max-w-4xl mx-auto mt-8">
      {gesture ? (
        <div className="space-y-6">
          <div className="bg-white dark:bg-slate-800 rounded-xl p-6 border border-slate-200 dark:border-slate-700 shadow-lg">
            <div className="flex flex-col md:flex-row items-center justify-between gap-6">
              <div className="flex-1 space-y-2">
                <p className="text-sm text-slate-600 dark:text-slate-400">Detected Sign</p>
                <p className="text-3xl font-bold text-slate-900 dark:text-white">
                  {gesture.text}
                </p>
              </div>

              <div className="text-center">
                <p className="text-sm text-slate-600 dark:text-slate-400 mb-2">Confidence</p>
                <div className="text-2xl font-bold">
                  <span className={getConfidenceColor(gesture.confidence)}>
                    {Math.round(gesture.confidence * 100)}%
                  </span>
                </div>
              </div>
            </div>

            {gesture.confidence < 0.6 && (
              <div className="mt-4 p-3 rounded bg-amber-50 dark:bg-amber-900/20 text-sm text-amber-800 dark:text-amber-200 border border-amber-200 dark:border-amber-800">
                💡 <strong>Tip:</strong> For better accuracy, ensure good lighting and position your hand clearly in the frame.
              </div>
            )}
          </div>

          {translations && translations.length > 0 && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {translations.map((trans) => (
                <div
                  key={trans.code}
                  className="bg-white dark:bg-slate-800 rounded-lg p-4 border border-slate-200 dark:border-slate-700 shadow hover:shadow-lg transition-shadow duration-200"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex-1">
                      <p className="text-sm font-medium text-slate-600 dark:text-slate-400 mb-2">
                        {trans.language}
                      </p>
                      <p className="text-xl font-bold text-slate-900 dark:text-white">
                        {trans.text}
                      </p>
                    </div>
                    {onSpeak && (
                      <Button
                        onClick={() => onSpeak(trans.text, trans.code)}
                        size="icon"
                        variant="ghost"
                        className="flex-shrink-0"
                      >
                        <Volume2 className="w-5 h-5" />
                      </Button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      ) : (
        <div className="bg-white dark:bg-slate-800 rounded-lg p-8 text-center border border-slate-200 dark:border-slate-700">
          <div className="text-5xl mb-3">🤚</div>
          <p className="text-slate-600 dark:text-slate-400">
            Upload an image to detect sign language
          </p>
        </div>
      )}
    </div>
  );
};
