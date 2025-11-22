import { motion } from 'framer-motion';
import { Upload, Brain, MessageSquare, Volume2 } from 'lucide-react';

const steps = [
  {
    icon: Upload,
    title: 'Image Upload',
    description: 'Upload or capture a sign language image with clear hand gestures',
  },
  {
    icon: Brain,
    title: 'Gesture Detection',
    description: 'AI analyzes hand landmarks using MediaPipe technology',
  },
  {
    icon: MessageSquare,
    title: 'Text Conversion',
    description: 'Recognized gestures are converted to readable text',
  },
  {
    icon: Volume2,
    title: 'Voice Output',
    description: 'Text is spoken aloud using natural speech synthesis',
  },
];

export const HowItWorks = () => {
  return (
    <section className="w-full max-w-6xl mx-auto mt-16 px-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-12"
      >
        <h2 className="text-2xl font-bold mb-3 text-foreground">
          How It Works
        </h2>
        <p className="text-muted-foreground max-w-2xl mx-auto">
          Our AI-powered system transforms sign language into speech, 
          making communication more accessible for everyone.
        </p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {steps.map((step, index) => (
          <motion.div
            key={step.title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="bg-card border border-border rounded-2xl p-8 text-center shadow-lg hover:shadow-2xl transition-all duration-500 hover:glow-primary group"
          >
            <div className="w-16 h-16 mx-auto mb-6 rounded-full bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center glow-primary group-hover:glow-accent transition-all duration-500">
              <step.icon className="w-8 h-8 text-primary" />
            </div>
            <h3 className="font-semibold mb-2 text-foreground">{step.title}</h3>
            <p className="text-sm text-muted-foreground">{step.description}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
};
