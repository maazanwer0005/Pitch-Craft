import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { Sparkles, TrendingUp, Target, Zap } from 'lucide-react';
import { PitchCard } from './PitchCard';
import { projectId, publicAnonKey } from '../utils/supabase/info';

interface DashboardProps {
  accessToken: string;
  userName?: string;
  onViewPitch: (pitch: any) => void;
}

export function Dashboard({ accessToken, userName, onViewPitch }: DashboardProps) {
  const [pitches, setPitches] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadPitches();
  }, []);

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
        setPitches(pitches.filter(p => p.id !== pitchId));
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
        {/* Welcome Header */}
        <div className="mb-12">
          <h1 className="text-4xl mb-4">
            Welcome back{userName ? `, ${userName}` : ''}! 👋
          </h1>
          <p className="text-xl text-gray-400">
            Your AI-powered startup pitch partner is ready to help you succeed
          </p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          {[
            { label: 'Total Pitches', value: pitches.length, icon: Sparkles, color: 'primary' },
            { label: 'Success Rate', value: '95%', icon: TrendingUp, color: 'accent' },
            { label: 'Avg. Generation Time', value: '45s', icon: Zap, color: 'primary' },
          ].map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 + 0.2 }}
              className="bg-gradient-to-br from-card to-secondary border border-primary/20 rounded-2xl p-6 shadow-lg"
            >
              <stat.icon className={`w-8 h-8 text-${stat.color} mb-3`} />
              <p className="text-3xl mb-1">{stat.value}</p>
              <p className="text-sm text-gray-400">{stat.label}</p>
            </motion.div>
          ))}
        </div>

        {/* Recent Pitches */}
        <div>
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl">Recent Pitches</h2>
            <Target className="w-6 h-6 text-primary" />
          </div>

          {loading ? (
            <div className="text-center py-12">
              <div className="inline-block animate-spin text-primary text-4xl">⚡</div>
              <p className="text-gray-400 mt-4">Loading your pitches...</p>
            </div>
          ) : pitches.length === 0 ? (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="bg-gradient-to-br from-card to-secondary border border-primary/20 rounded-2xl p-12 text-center"
            >
              <Sparkles className="w-16 h-16 text-primary mx-auto mb-4" />
              <h3 className="text-xl mb-2">No pitches yet</h3>
              <p className="text-gray-400">
                Create your first pitch to get started on your startup journey!
              </p>
            </motion.div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {pitches.slice(0, 6).map((pitch, index) => (
                <motion.div
                  key={pitch.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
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
        </div>
      </motion.div>
    </div>
  );
}
