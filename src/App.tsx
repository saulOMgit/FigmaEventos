import { AuthProvider, useAuth } from './components/AuthContext';
import { Navbar } from './components/Navbar';
import { AuthPage } from './components/AuthPage';
import { EventsPage } from './components/EventsPage';
import { Toaster } from './components/ui/sonner';

function AppContent() {
  const { user } = useAuth();

  return (
    <div className="min-h-screen bg-background">
      {user ? (
        <>
          <Navbar />
          <EventsPage />
        </>
      ) : (
        <AuthPage />
      )}
      <Toaster />
    </div>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
}
