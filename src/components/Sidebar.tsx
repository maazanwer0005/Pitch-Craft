import { motion } from 'motion/react';
import { Sparkles, Plus, Save, User, LogOut } from 'lucide-react';
import { Button } from './ui/button';

interface SidebarProps {
  activeView: 'dashboard' | 'create' | 'saved' | 'profile';
  onNavigate: (view: 'dashboard' | 'create' | 'saved' | 'profile') => void;
  onLogout: () => void;
  userName?: string;
}

export function Sidebar({ activeView, onNavigate, onLogout, userName }: SidebarProps) {
  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: Sparkles },
    { id: 'create', label: 'Create Pitch', icon: Plus },
    { id: 'saved', label: 'Saved Pitches', icon: Save },
    { id: 'profile', label: 'Profile', icon: User },
  ] as const;

  return (
    <motion.div
      initial={{ x: -300 }}
      animate={{ x: 0 }}
      transition={{ duration: 0.5, type: 'spring' }}
      className="w-64 h-screen bg-sidebar border-r border-sidebar-border flex flex-col"
    >
      {/* Logo */}
      <div className="p-6 border-b border-sidebar-border">
        <div className="flex items-center gap-2">
          <Sparkles className="w-8 h-8 text-primary" />
          <span className="text-xl bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
            PitchCraft
          </span>
        </div>
        {userName && (
          <p className="text-sm text-gray-400 mt-2">Welcome, {userName}!</p>
        )}
      </div>

      {/* Menu Items */}
      <nav className="flex-1 p-4 space-y-2">
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeView === item.id;
          
          return (
            <Button
              key={item.id}
              onClick={() => onNavigate(item.id)}
              variant="ghost"
              className={`w-full justify-start gap-3 rounded-xl transition-all ${
                isActive
                  ? 'bg-primary text-black hover:bg-primary hover:text-black'
                  : 'text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground'
              }`}
            >
              <Icon className="w-5 h-5" />
              {item.label}
            </Button>
          );
        })}
      </nav>

      {/* Logout */}
      <div className="p-4 border-t border-sidebar-border">
        <Button
          onClick={onLogout}
          variant="ghost"
          className="w-full justify-start gap-3 text-destructive hover:bg-destructive/10 hover:text-destructive rounded-xl"
        >
          <LogOut className="w-5 h-5" />
          Logout
        </Button>
      </div>
    </motion.div>
  );
}
