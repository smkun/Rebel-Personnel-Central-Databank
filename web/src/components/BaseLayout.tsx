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
            <svg className="w-12 h-12 text-red-500 flex-shrink-0" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 2L8 8.5L2 12l6 3.5L12 22l4-6.5L22 12l-6-3.5L12 2zm0 3.5l2.5 4L18 12l-3.5 2.5L12 18.5l-2.5-4L6 12l3.5-2.5L12 5.5z"/>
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
