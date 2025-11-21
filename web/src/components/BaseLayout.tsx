import { ReactNode } from 'react';
import { Link } from 'react-router-dom';

interface BaseLayoutProps {
  children: ReactNode;
  title?: string;
  showBackButton?: boolean;
}

export function BaseLayout({ children, title = 'REBEL PERSONNEL CENTRAL DATABANK', showBackButton = false }: BaseLayoutProps) {
  return (
    <div className="min-h-screen bg-stone-900 text-stone-100 flex flex-col">
      {/* Header */}
      <header className="border-b-2 border-yellow-500 bg-stone-800 py-6">
        <div className="container mx-auto px-4">
          {showBackButton && (
            <Link to="/" className="text-yellow-500 hover:text-yellow-400 mb-2 inline-block transition-colors">
              ← Back to Database
            </Link>
          )}
          <div className="flex items-center gap-4">
            {/* Rebel Alliance Icon */}
            <svg className="w-12 h-12 text-red-500 flex-shrink-0" viewBox="0 0 100 100" fill="currentColor">
              <path d="M50 10 L35 35 L10 50 L35 65 L50 90 L65 65 L90 50 L65 35 Z M50 25 L58 42 L75 50 L58 58 L50 75 L42 58 L25 50 L42 42 Z"/>
              <circle cx="50" cy="50" r="8" fill="currentColor"/>
              <path d="M50 20 Q30 30 20 50 Q30 70 50 80 Q70 70 80 50 Q70 30 50 20 Z" fill="none" stroke="currentColor" strokeWidth="2"/>
            </svg>
            <div className="flex-1">
              <h1 className="font-heading text-4xl text-yellow-500 mb-2">
                {title}
              </h1>
              <p className="text-stone-400 font-mono text-sm">
                CLASSIFIED // ALLIANCE EYES ONLY
              </p>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1">
        {children}
      </main>

      {/* Footer */}
      <footer className="border-t-2 border-yellow-500 bg-stone-800 py-4 mt-12">
        <div className="container mx-auto px-4 text-center">
          <p className="text-stone-500 text-sm font-mono">
            Wings of Defiance // May the Force be with us
          </p>
        </div>
      </footer>
    </div>
  );
}
