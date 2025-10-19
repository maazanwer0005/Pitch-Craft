import { useState } from 'react';
import { motion } from 'motion/react';
import { Sparkles, Wand2 } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Textarea } from './ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { projectId, publicAnonKey } from '../utils/supabase/info';

interface CreatePitchProps {
  accessToken: string;
  onPitchGenerated: (pitch: any) => void;
}

export function CreatePitch({ accessToken, onPitchGenerated }: CreatePitchProps) {
  const [ideaName, setIdeaName] = useState('');
  const [description, setDescription] = useState('');
  const [industry, setIndustry] = useState('');
  const [targetAudience, setTargetAudience] = useState('');
  const [tone, setTone] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const industries = [
    'Technology',
    'Fashion',
    'Healthcare',
    'Finance',
    'Education',
    'Entertainment',
    'Food',
    'E-commerce',
    'SaaS',
    'AI/ML',
    'Other',
  ];

  const tones = [
    { value: 'formal', label: 'Formal' },
    { value: 'fun', label: 'Fun' },
    { value: 'investor-pitch', label: 'Investor Pitch' },
    { value: 'creative', label: 'Creative' },
  ];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const response = await fetch(`https://${projectId}.supabase.co/functions/v1/make-server-9cc1fd33/generate-pitch`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${accessToken}`,
        },
        body: JSON.stringify({
          ideaName,
          description,
          industry,
          targetAudience,
          tone,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Failed to generate pitch');
      }

      onPitchGenerated(data.pitch);
    } catch (err) {
      console.error('Pitch generation error:', err);
      setError(err instanceof Error ? err.message : 'Failed to generate pitch');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex-1 p-8 overflow-y-auto">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="max-w-3xl mx-auto"
      >
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-block mb-4">
            <div className="bg-gradient-to-r from-primary to-accent p-1 rounded-full">
              <div className="bg-black px-6 py-2 rounded-full flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-primary" />
                <span className="text-primary">AI Pitch Generator</span>
              </div>
            </div>
          </div>
          <h1 className="text-4xl mb-4 bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
            Generate Your Startup Pitch
          </h1>
          <p className="text-xl text-gray-400">
            Tell us about your idea and let AI craft a compelling pitch
          </p>
        </div>

        {/* Form */}
        <div className="bg-gradient-to-br from-card to-secondary border border-primary/20 rounded-3xl p-8 shadow-2xl">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="ideaName">Startup Idea Name *</Label>
              <Input
                id="ideaName"
                value={ideaName}
                onChange={(e) => setIdeaName(e.target.value)}
                required
                className="bg-input-background border-primary/30 text-white placeholder:text-gray-500 focus:border-primary focus:ring-primary rounded-xl"
                placeholder="e.g., CloudSync, FitMentor, EduLearn"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="description">Short Description *</Label>
              <Textarea
                id="description"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                required
                rows={4}
                className="bg-input-background border-primary/30 text-white placeholder:text-gray-500 focus:border-primary focus:ring-primary rounded-xl resize-none"
                placeholder="Describe your startup idea in a few sentences..."
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label htmlFor="industry">Industry *</Label>
                <Select value={industry} onValueChange={setIndustry} required>
                  <SelectTrigger className="bg-input-background border-primary/30 text-white focus:border-primary focus:ring-primary rounded-xl">
                    <SelectValue placeholder="Select industry" />
                  </SelectTrigger>
                  <SelectContent className="bg-card border-primary/30 text-white">
                    {industries.map((ind) => (
                      <SelectItem key={ind} value={ind} className="focus:bg-primary/20">
                        {ind}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="tone">Tone *</Label>
                <Select value={tone} onValueChange={setTone} required>
                  <SelectTrigger className="bg-input-background border-primary/30 text-white focus:border-primary focus:ring-primary rounded-xl">
                    <SelectValue placeholder="Select tone" />
                  </SelectTrigger>
                  <SelectContent className="bg-card border-primary/30 text-white">
                    {tones.map((t) => (
                      <SelectItem key={t.value} value={t.value} className="focus:bg-primary/20">
                        {t.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="targetAudience">Target Audience *</Label>
              <Input
                id="targetAudience"
                value={targetAudience}
                onChange={(e) => setTargetAudience(e.target.value)}
                required
                className="bg-input-background border-primary/30 text-white placeholder:text-gray-500 focus:border-primary focus:ring-primary rounded-xl"
                placeholder="e.g., Small business owners, College students, Fitness enthusiasts"
              />
            </div>

            {error && (
              <div className="bg-destructive/10 border border-destructive/50 text-destructive-foreground rounded-xl p-3 text-sm">
                {error}
              </div>
            )}

            <Button
              type="submit"
              disabled={loading}
              className="w-full bg-primary text-black hover:bg-accent transition-all shadow-lg shadow-primary/50 hover:shadow-accent/50 rounded-xl py-6 text-lg"
            >
              {loading ? (
                <span className="flex items-center justify-center">
                  <span className="animate-spin mr-2 text-2xl">⚡</span>
                  AI is generating your pitch...
                </span>
              ) : (
                <span className="flex items-center justify-center">
                  <Wand2 className="w-5 h-5 mr-2" />
                  Generate My Pitch
                </span>
              )}
            </Button>
          </form>
        </div>

        {loading && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="mt-8 text-center"
          >
            <div className="inline-block bg-gradient-to-br from-card to-secondary border border-primary/20 rounded-2xl p-8">
              <div className="animate-pulse space-y-3">
                <Sparkles className="w-12 h-12 text-primary mx-auto" />
                <p className="text-lg text-primary">Analyzing your idea...</p>
                <p className="text-sm text-gray-400">Crafting the perfect pitch</p>
              </div>
            </div>
          </motion.div>
        )}
      </motion.div>
    </div>
  );
}
