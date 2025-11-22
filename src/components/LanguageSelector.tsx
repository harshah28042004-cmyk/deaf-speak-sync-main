import { motion } from 'framer-motion';
import { Globe } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { getAvailableLanguages } from '@/utils/translations';

interface LanguageSelectorProps {
  selectedLanguages: string[];
  onLanguageToggle: (language: string) => void;
}

export const LanguageSelector = ({
  selectedLanguages,
  onLanguageToggle,
}: LanguageSelectorProps) => {
  const languages = getAvailableLanguages();

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="flex flex-col items-center space-y-4 bg-card p-6 rounded-2xl border border-border shadow-lg glow-primary hover:glow-accent transition-all duration-500"
    >
      <div className="flex items-center gap-2 text-muted-foreground">
        <Globe className="w-5 h-5" />
        <span className="text-sm font-medium">Select Languages for Translation</span>
      </div>

      <div className="flex flex-wrap gap-2 justify-center max-w-2xl">
        {languages.map((lang) => (
          <Button
            key={lang.code}
            onClick={() => onLanguageToggle(lang.code)}
            variant={selectedLanguages.includes(lang.code) ? 'default' : 'outline'}
            size="sm"
            className="min-w-[120px] transition-all duration-200 hover:scale-105 relative group gap-2"
          >
            <span className="font-medium">{lang.nativeName}</span>
            <span className="text-xs opacity-75">({lang.name})</span>
            {selectedLanguages.includes(lang.code) && (
              <div className="absolute -top-1 -right-1 w-3 h-3 bg-primary rounded-full border-2 border-background" />
            )}
          </Button>
        ))}
      </div>

      <div className="flex flex-wrap gap-1 justify-center">
        {selectedLanguages.map((code) => {
          const lang = languages.find(l => l.code === code);
          return (
            <Badge key={code} variant="secondary" className="text-xs px-2 py-1">
              {lang?.nativeName}
            </Badge>
          );
        })}
      </div>

      <div className="text-xs text-muted-foreground text-center max-w-md">
        Choose languages to see translations of detected signs. Multiple languages can be selected for comprehensive communication support.
      </div>
    </motion.div>
  );
};
