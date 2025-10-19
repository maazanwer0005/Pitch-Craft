import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { Save, Search } from 'lucide-react';
import { PitchCard } from './PitchCard';
import { Input } from './ui/input';
import { projectId, publicAnonKey } from '../utils/supabase/info';

interface SavedPitchesProps {
  accessToken: string;
  onViewPitch: (pitch: any) => void;
}

export function SavedPitches({ accessToken, onViewPitch }: SavedPitchesProps) {
  const [pitches, setPitches] = useState<any[]>([]);
  const [filteredPitches, setFilteredPitches] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    loadPitches();
  }, []);

  useEffect(() => {
    if (searchQuery.trim() === '') {
      setFilteredPitches(pitches);
    } else {
      const query = searchQuery.toLowerCase();
      const filtered = pitches.filter(
        (pitch) =>
          pitch.input.ideaName.toLowerCase().includes(query) ||
          pitch.input.description.toLowerCase().includes(query) ||
          pitch.input.industry.toLowerCase().includes(query) ||
          pitch.output.tagline.toLowerCase().includes(query)
      );
      setFilteredPitches(filtered);
    }
  }, [searchQuery, pitches]);

  const loadPitches = async () => {
    try {
      const response = await fetch(`https://${projectId}.supabase.co/functions/v1/make-server-9cc1fd33/pitches`, {
        headers: {
          'Authorization': `Bearer ${accessToken}`,
        },
      });

      const data = await response.json();

      if (response.ok) {
        setPitches(data.pitches || []);
        setFilteredPitches(data.pitches || []);
      } else {
        console.error('Failed to load pitches:', data.error);
      }
    } catch (error) {
      console.error('Error loading pitches:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleDeletePitch = async (pitchId: string) => {
    try {
      const response = await fetch(`https://${projectId}.supabase.co/functions/v1/make-server-9cc1fd33/pitches/${pitchId}`, {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${accessToken}`,
        },
      });

      if (response.ok) {
        const updatedPitches = pitches.filter(p => p.id !== pitchId);
        setPitches(updatedPitches);
        setFilteredPitches(updatedPitches.filter(
          p => searchQuery.trim() === '' ||
          p.input.ideaName.toLowerCase().includes(searchQuery.toLowerCase()) ||
          p.input.description.toLowerCase().includes(searchQuery.toLowerCase())
        ));
      } else {
        console.error('Failed to delete pitch');
      }
    } catch (error) {
      console.error('Error deleting pitch:', error);
    }
  };

  return (
    <div className="flex-1 p-8 overflow-y-auto">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-4">
            <Save className="w-8 h-8 text-primary" />
            <h1 className="text-4xl">Saved Pitches</h1>
          </div>
          <p className="text-xl text-gray-400 mb-6">
            All your generated startup pitches in one place
          </p>

          {/* Search */}
          <div className="relative max-w-md">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <Input
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search pitches..."
              className="pl-12 bg-input-background border-primary/30 text-white placeholder:text-gray-500 focus:border-primary focus:ring-primary rounded-xl"
            />
          </div>
        </div>

        {/* Pitches Grid */}
        {loading ? (
          <div className="text-center py-12">
            <div className="inline-block animate-spin text-primary text-4xl">⚡</div>
            <p className="text-gray-400 mt-4">Loading your pitches...</p>
          </div>
        ) : filteredPitches.length === 0 ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="bg-gradient-to-br from-card to-secondary border border-primary/20 rounded-2xl p-12 text-center"
          >
            <Save className="w-16 h-16 text-primary mx-auto mb-4" />
            <h3 className="text-xl mb-2">
              {searchQuery ? 'No pitches found' : 'No saved pitches yet'}
            </h3>
            <p className="text-gray-400">
              {searchQuery
                ? 'Try a different search term'
                : 'Create and save your first pitch to see it here'}
            </p>
          </motion.div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredPitches.map((pitch, index) => (
              <motion.div
                key={pitch.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
              >
                <PitchCard
                  pitch={pitch}
                  onClick={() => onViewPitch(pitch)}
                  onDelete={() => handleDeletePitch(pitch.id)}
                />
              </motion.div>
            ))}
          </div>
        )}
      </motion.div>
    </div>
  );
}
