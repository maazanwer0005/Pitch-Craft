import { motion } from 'motion/react';
import { User, Mail, Calendar, Sparkles } from 'lucide-react';

interface ProfileProps {
  userName?: string;
  userEmail?: string;
}

export function Profile({ userName, userEmail }: ProfileProps) {
  const joinDate = new Date().toLocaleDateString('en-US', {
    month: 'long',
    year: 'numeric',
  });

  return (
    <div className="flex-1 p-8 overflow-y-auto">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="max-w-2xl mx-auto"
      >
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-block mb-4">
            <div className="bg-gradient-to-r from-primary to-accent p-1 rounded-full">
              <div className="bg-black p-6 rounded-full">
                <User className="w-16 h-16 text-primary" />
              </div>
            </div>
          </div>
          <h1 className="text-4xl mb-2">{userName || 'User'}</h1>
          <p className="text-gray-400">PitchCraft Member</p>
        </div>

        {/* Profile Info */}
        <div className="space-y-6">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-gradient-to-br from-card to-secondary border border-primary/20 rounded-3xl p-6 shadow-xl"
          >
            <div className="flex items-center gap-4">
              <div className="bg-primary/20 p-3 rounded-xl">
                <User className="w-6 h-6 text-primary" />
              </div>
              <div>
                <p className="text-sm text-gray-400">Full Name</p>
                <p className="text-lg">{userName || 'Not set'}</p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
            className="bg-gradient-to-br from-card to-secondary border border-primary/20 rounded-3xl p-6 shadow-xl"
          >
            <div className="flex items-center gap-4">
              <div className="bg-primary/20 p-3 rounded-xl">
                <Mail className="w-6 h-6 text-primary" />
              </div>
              <div>
                <p className="text-sm text-gray-400">Email Address</p>
                <p className="text-lg">{userEmail || 'Not set'}</p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 }}
            className="bg-gradient-to-br from-card to-secondary border border-primary/20 rounded-3xl p-6 shadow-xl"
          >
            <div className="flex items-center gap-4">
              <div className="bg-primary/20 p-3 rounded-xl">
                <Calendar className="w-6 h-6 text-primary" />
              </div>
              <div>
                <p className="text-sm text-gray-400">Member Since</p>
                <p className="text-lg">{joinDate}</p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="bg-gradient-to-br from-primary/10 to-accent/10 border border-primary/30 rounded-3xl p-8 text-center"
          >
            <Sparkles className="w-12 h-12 text-primary mx-auto mb-4" />
            <h3 className="text-xl mb-2">Premium Features Coming Soon</h3>
            <p className="text-gray-400">
              Advanced analytics, team collaboration, and more AI-powered tools
            </p>
          </motion.div>
        </div>
      </motion.div>
    </div>
  );
}
