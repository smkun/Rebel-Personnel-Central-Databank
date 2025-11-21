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
            <img 
              src="/images/rebel-icon.png" 
              alt="Rebel Alliance" 
              className="w-12 h-12 flex-shrink-0"
            />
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
