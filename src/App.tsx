import { useState, useEffect } from 'react';
import { Landing } from './components/Landing';
import { SignUp } from './components/SignUp';
import { Login } from './components/Login';
import { Sidebar } from './components/Sidebar';
import { Dashboard } from './components/Dashboard';
import { CreatePitch } from './components/CreatePitch';
import { GeneratedPitch } from './components/GeneratedPitch';
import { SavedPitches } from './components/SavedPitches';
import { Profile } from './components/Profile';
import { createClient } from '@supabase/supabase-js';
import { Toaster } from './components/ui/sonner';
import { projectId, publicAnonKey } from './utils/supabase/info';

const supabase = createClient(
  `https://${projectId}.supabase.co`,
  publicAnonKey
);

type Page = 'landing' | 'signup' | 'login' | 'app';
type View = 'dashboard' | 'create' | 'saved' | 'profile' | 'generated';

export default function App() {
  const [page, setPage] = useState<Page>('landing');
  const [view, setView] = useState<View>('dashboard');
  const [accessToken, setAccessToken] = useState<string | null>(null);
  const [userName, setUserName] = useState<string>('');
  const [userEmail, setUserEmail] = useState<string>('');
  const [currentPitch, setCurrentPitch] = useState<any>(null);

  useEffect(() => {
    checkSession();
  }, []);

  const checkSession = async () => {
    try {
      const { data: { session } } = await supabase.auth.getSession();
      
      if (session?.access_token) {
        setAccessToken(session.access_token);
        setUserName(session.user?.user_metadata?.name || '');
        setUserEmail(session.user?.email || '');
        setPage('app');
      }
    } catch (error) {
      console.error('Session check error:', error);
    }
  };

  const handleLogin = (token: string) => {
    setAccessToken(token);
    checkSession();
    setPage('app');
    setView('dashboard');
  };

  const handleSignUpSuccess = () => {
    setPage('login');
  };

  const handleLogout = async () => {
    await supabase.auth.signOut();
    setAccessToken(null);
    setUserName('');
    setUserEmail('');
    setPage('landing');
    setView('dashboard');
    setCurrentPitch(null);
  };

  const handlePitchGenerated = (pitch: any) => {
    setCurrentPitch(pitch);
    setView('generated');
  };

  const handleViewPitch = (pitch: any) => {
    setCurrentPitch(pitch);
    setView('generated');
  };

  const handleRegenerate = () => {
    setView('create');
    setCurrentPitch(null);
  };

  const handleBackToDashboard = () => {
    setView('dashboard');
    setCurrentPitch(null);
  };

  // Landing Page
  if (page === 'landing') {
    return (
      <>
        <Landing
          onGetStarted={() => setPage('signup')}
          onLogin={() => setPage('login')}
        />
        <Toaster />
      </>
    );
  }

  // Sign Up Page
  if (page === 'signup') {
    return (
      <>
        <SignUp
          onBack={() => setPage('landing')}
          onSuccess={handleSignUpSuccess}
        />
        <Toaster />
      </>
    );
  }

  // Login Page
  if (page === 'login') {
    return (
      <>
        <Login
          onBack={() => setPage('landing')}
          onSignUp={() => setPage('signup')}
          onSuccess={handleLogin}
        />
        <Toaster />
      </>
    );
  }

  // Main App (Dashboard with Sidebar)
  if (page === 'app' && accessToken) {
    return (
      <>
        <div className="flex h-screen bg-black text-white">
          <Sidebar
            activeView={view === 'generated' ? 'dashboard' : view}
            onNavigate={setView}
            onLogout={handleLogout}
            userName={userName}
          />
          
          <div className="flex-1 flex flex-col overflow-hidden">
            {view === 'dashboard' && (
              <Dashboard
                accessToken={accessToken}
                userName={userName}
                onViewPitch={handleViewPitch}
              />
            )}
            
            {view === 'create' && (
              <CreatePitch
                accessToken={accessToken}
                onPitchGenerated={handlePitchGenerated}
              />
            )}
            
            {view === 'generated' && currentPitch && (
              <GeneratedPitch
                pitch={currentPitch}
                accessToken={accessToken}
                onRegenerate={handleRegenerate}
                onBack={handleBackToDashboard}
              />
            )}
            
            {view === 'saved' && (
              <SavedPitches
                accessToken={accessToken}
                onViewPitch={handleViewPitch}
              />
            )}
            
            {view === 'profile' && (
              <Profile userName={userName} userEmail={userEmail} />
            )}
          </div>
        </div>
        <Toaster />
      </>
    );
  }

  return null;
}
