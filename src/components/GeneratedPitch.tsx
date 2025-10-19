import { useState } from 'react';
import { motion } from 'motion/react';
import { Sparkles, RefreshCw, Save, Download, Copy, Check } from 'lucide-react';
import { Button } from './ui/button';
import { projectId, publicAnonKey } from '../utils/supabase/info';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { getIndustryImages } from '../utils/industry-images';

interface GeneratedPitchProps {
  pitch: any;
  accessToken: string;
  onRegenerate: () => void;
  onBack: () => void;
}

export function GeneratedPitch({ pitch, accessToken, onRegenerate, onBack }: GeneratedPitchProps) {
  const [saved, setSaved] = useState(false);
  const [saving, setSaving] = useState(false);
  const [copied, setCopied] = useState<string | null>(null);
  
  // Get contextual images based on industry
  const images = getIndustryImages(pitch.input.industry);
  const heroImage = images.hero;
  const industryImage = images.context;

  const handleSave = async () => {
    setSaving(true);
    try {
      const response = await fetch(`https://${projectId}.supabase.co/functions/v1/make-server-9cc1fd33/save-pitch`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${accessToken}`,
        },
        body: JSON.stringify({ pitch }),
      });

      const data = await response.json();

      if (response.ok) {
        setSaved(true);
        setTimeout(() => setSaved(false), 3000);
      } else {
        console.error('Failed to save pitch:', data.error);
      }
    } catch (error) {
      console.error('Error saving pitch:', error);
    } finally {
      setSaving(false);
    }
  };

  const handleExportPDF = () => {
    window.print();
  };

  const copyToClipboard = (text: string, label: string) => {
    navigator.clipboard.writeText(text);
    setCopied(label);
    setTimeout(() => setCopied(null), 2000);
  };

  return (
    <div className="flex-1 overflow-y-auto">
      {/* Hero Section with Dynamic Image */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
        className="relative h-96 overflow-hidden"
      >
        {heroImage && (
          <ImageWithFallback
            src={heroImage}
            alt={pitch.input.ideaName}
            className="w-full h-full object-cover"
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/60 to-transparent"></div>
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-6">
          <motion.div
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.3 }}
          >
            <Sparkles className="w-12 h-12 text-primary mx-auto mb-4" />
            <h1 className="text-5xl md:text-6xl mb-4 bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              {pitch.output.startupName}
            </h1>
            <p className="text-2xl text-primary mb-6">{pitch.output.tagline}</p>
            <div className="flex gap-4 justify-center">
              <Button
                onClick={handleSave}
                disabled={saving || saved}
                className="bg-primary text-black hover:bg-accent transition-all shadow-lg"
              >
                {saved ? (
                  <>
                    <Check className="w-4 h-4 mr-2" />
                    Saved!
                  </>
                ) : (
                  <>
                    <Save className="w-4 h-4 mr-2" />
                    {saving ? 'Saving...' : 'Save Pitch'}
                  </>
                )}
              </Button>
              <Button
                onClick={onRegenerate}
                variant="outline"
                className="border-primary text-primary hover:bg-primary hover:text-black"
              >
                <RefreshCw className="w-4 h-4 mr-2" />
                Regenerate
              </Button>
              <Button
                onClick={handleExportPDF}
                variant="outline"
                className="border-primary text-primary hover:bg-primary hover:text-black"
              >
                <Download className="w-4 h-4 mr-2" />
                Export PDF
              </Button>
            </div>
          </motion.div>
        </div>
      </motion.div>

      {/* Content */}
      <div className="max-w-6xl mx-auto px-6 py-12 space-y-12">
        {/* Elevator Pitch */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="bg-gradient-to-br from-card to-secondary border border-primary/20 rounded-3xl p-8 shadow-xl"
        >
          <div className="flex justify-between items-start mb-4">
            <h2 className="text-2xl text-primary">Elevator Pitch</h2>
            <Button
              onClick={() => copyToClipboard(pitch.output.elevatorPitch, 'elevator')}
              variant="ghost"
              size="sm"
              className="text-gray-400 hover:text-primary"
            >
              {copied === 'elevator' ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
            </Button>
          </div>
          <p className="text-lg text-gray-300 leading-relaxed">{pitch.output.elevatorPitch}</p>
        </motion.section>

        {/* Problem & Solution */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <motion.section
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.5 }}
            className="bg-gradient-to-br from-card to-secondary border border-primary/20 rounded-3xl p-8 shadow-xl"
          >
            <div className="flex justify-between items-start mb-4">
              <h2 className="text-2xl text-primary">Problem</h2>
              <Button
                onClick={() => copyToClipboard(pitch.output.problem, 'problem')}
                variant="ghost"
                size="sm"
                className="text-gray-400 hover:text-primary"
              >
                {copied === 'problem' ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
              </Button>
            </div>
            <p className="text-gray-300 leading-relaxed">{pitch.output.problem}</p>
          </motion.section>

          <motion.section
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.5 }}
            className="bg-gradient-to-br from-card to-secondary border border-primary/20 rounded-3xl p-8 shadow-xl"
          >
            <div className="flex justify-between items-start mb-4">
              <h2 className="text-2xl text-primary">Solution</h2>
              <Button
                onClick={() => copyToClipboard(pitch.output.solution, 'solution')}
                variant="ghost"
                size="sm"
                className="text-gray-400 hover:text-primary"
              >
                {copied === 'solution' ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
              </Button>
            </div>
            <p className="text-gray-300 leading-relaxed">{pitch.output.solution}</p>
          </motion.section>
        </div>

        {/* Target Persona with Industry Image */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="bg-gradient-to-br from-card to-secondary border border-primary/20 rounded-3xl overflow-hidden shadow-xl"
        >
          <div className="grid grid-cols-1 md:grid-cols-2">
            <div className="p-8">
              <div className="flex justify-between items-start mb-4">
                <h2 className="text-2xl text-primary">Target Audience</h2>
                <Button
                  onClick={() => copyToClipboard(pitch.output.targetPersona, 'persona')}
                  variant="ghost"
                  size="sm"
                  className="text-gray-400 hover:text-primary"
                >
                  {copied === 'persona' ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                </Button>
              </div>
              <p className="text-gray-300 leading-relaxed">{pitch.output.targetPersona}</p>
            </div>
            {industryImage && (
              <div className="relative h-64 md:h-auto">
                <ImageWithFallback
                  src={industryImage}
                  alt="Target audience"
                  className="w-full h-full object-cover"
                />
              </div>
            )}
          </div>
        </motion.section>

        {/* Hero Text & Color Palette */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7 }}
            className="bg-gradient-to-br from-card to-secondary border border-primary/20 rounded-3xl p-8 shadow-xl"
          >
            <div className="flex justify-between items-start mb-4">
              <h2 className="text-2xl text-primary">Landing Page Hero</h2>
              <Button
                onClick={() => copyToClipboard(pitch.output.heroText, 'hero')}
                variant="ghost"
                size="sm"
                className="text-gray-400 hover:text-primary"
              >
                {copied === 'hero' ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
              </Button>
            </div>
            <p className="text-gray-300 leading-relaxed">{pitch.output.heroText}</p>
          </motion.section>

          <motion.section
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7 }}
            className="bg-gradient-to-br from-card to-secondary border border-primary/20 rounded-3xl p-8 shadow-xl"
          >
            <h2 className="text-2xl text-primary mb-4">Suggested Color Palette</h2>
            <div className="grid grid-cols-4 gap-4">
              {pitch.output.colorPalette.map((color: string, index: number) => (
                <div key={index} className="space-y-2">
                  <div
                    className="w-full h-20 rounded-xl shadow-lg border border-primary/20"
                    style={{ backgroundColor: color }}
                  ></div>
                  <p className="text-xs text-gray-400 text-center font-mono">{color}</p>
                </div>
              ))}
            </div>
          </motion.section>
        </div>

        {/* Logo Concept */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          className="bg-gradient-to-br from-card to-secondary border border-primary/20 rounded-3xl p-8 shadow-xl"
        >
          <div className="flex justify-between items-start mb-4">
            <h2 className="text-2xl text-primary">Logo Concept</h2>
            <Button
              onClick={() => copyToClipboard(pitch.output.logoConcept, 'logo')}
              variant="ghost"
              size="sm"
              className="text-gray-400 hover:text-primary"
            >
              {copied === 'logo' ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
            </Button>
          </div>
          <p className="text-gray-300 leading-relaxed">{pitch.output.logoConcept}</p>
        </motion.section>

        {/* Back Button */}
        <div className="text-center py-8">
          <Button
            onClick={onBack}
            variant="outline"
            size="lg"
            className="border-primary text-primary hover:bg-primary hover:text-black"
          >
            Back to Dashboard
          </Button>
        </div>
      </div>

      {/* Footer */}
      <footer className="text-center py-8 border-t border-primary/20">
        <p className="text-gray-400">
          <Sparkles className="w-4 h-4 inline mr-2" />
          PitchCraft – Empowering Every Idea
        </p>
      </footer>
    </div>
  );
}
