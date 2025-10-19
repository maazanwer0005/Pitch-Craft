import { motion } from 'motion/react';
import { Calendar, Trash2 } from 'lucide-react';
import { Button } from './ui/button';

interface PitchCardProps {
  pitch: {
    id: string;
    createdAt: string;
    input: {
      ideaName: string;
      description: string;
      industry: string;
    };
    output: {
      tagline: string;
    };
  };
  onClick: () => void;
  onDelete?: () => void;
}

export function PitchCard({ pitch, onClick, onDelete }: PitchCardProps) {
  const formattedDate = new Date(pitch.createdAt).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });

  return (
    <motion.div
      whileHover={{ scale: 1.02, y: -5 }}
      className="bg-gradient-to-br from-card to-secondary border border-primary/20 rounded-2xl p-6 cursor-pointer shadow-lg hover:shadow-primary/20 transition-all group"
      onClick={onClick}
    >
      <div className="flex justify-between items-start mb-4">
        <div className="flex-1">
          <h3 className="text-xl text-white mb-2">{pitch.input.ideaName}</h3>
          <p className="text-sm text-primary mb-1">{pitch.output.tagline}</p>
        </div>
        {onDelete && (
          <Button
            onClick={(e) => {
              e.stopPropagation();
              onDelete();
            }}
            variant="ghost"
            size="sm"
            className="text-destructive hover:bg-destructive/10 hover:text-destructive opacity-0 group-hover:opacity-100 transition-opacity"
          >
            <Trash2 className="w-4 h-4" />
          </Button>
        )}
      </div>

      <p className="text-sm text-gray-400 mb-4 line-clamp-2">
        {pitch.input.description}
      </p>

      <div className="flex items-center justify-between text-xs text-gray-500">
        <span className="px-3 py-1 bg-primary/10 text-primary rounded-full">
          {pitch.input.industry}
        </span>
        <div className="flex items-center gap-1">
          <Calendar className="w-3 h-3" />
          {formattedDate}
        </div>
      </div>
    </motion.div>
  );
}
