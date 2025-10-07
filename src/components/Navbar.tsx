import { useAuth } from './AuthContext';
import { Button } from './ui/button';
import { LogOut, Calendar } from 'lucide-react';
import logoImage from 'figma:asset/c17aba08cb64fea174946f65d162a9d70af62f86.png';

export function Navbar() {
  const { user, logout } = useAuth();

  return (
    <nav className="border-b bg-white">
      <div className="container mx-auto px-4 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <img src={logoImage} alt="Gijón" className="h-8" />
          <span className="text-muted-foreground hidden sm:inline">Eventos</span>
        </div>
        
        {user && (
          <div className="flex items-center gap-4">
            <div className="hidden sm:flex items-center gap-2">
              <Calendar className="w-4 h-4 text-primary" />
              <span className="text-sm">{user.name}</span>
            </div>
            <Button variant="outline" size="sm" onClick={logout}>
              <LogOut className="w-4 h-4 sm:mr-2" />
              <span className="hidden sm:inline">Salir</span>
            </Button>
          </div>
        )}
      </div>
    </nav>
  );
}
