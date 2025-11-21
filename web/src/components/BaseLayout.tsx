import { ReactNode, useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';

interface BaseLayoutProps {
  children: ReactNode;
  title?: string;
  showBackButton?: boolean;
}

export function BaseLayout({ children, title = 'REBEL PERSONNEL CENTRAL DATABANK', showBackButton = false }: BaseLayoutProps) {
  const showEasterEgg = true; // Always show the Aurebesh message
  const [isTranslated, setIsTranslated] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    // Console log easter eggs
    console.log('%c╔═══════════════════════════════════════════╗', 'color: #eab308; font-weight: bold;');
    console.log('%c║   REBEL PERSONNEL CENTRAL DATABANK      ║', 'color: #eab308; font-weight: bold;');
    console.log('%c║   CLASSIFIED // ALLIANCE EYES ONLY      ║', 'color: #eab308; font-weight: bold;');
    console.log('%c╚═══════════════════════════════════════════╝', 'color: #eab308; font-weight: bold;');
    console.log('%c\n"Hope is like the sun. If you only believe in it when you can see it, you\'ll never make it through the night."\n- General Leia Organa\n', 'color: #a8a29e; font-style: italic;');
    console.log('%c⚠️  ALERT: This databank contains classified information about the Wings of Defiance campaign.', 'color: #ef4444; font-weight: bold;');
    console.log('%cMay the Force be with you, developer. 🚀', 'color: #22c55e;');

    // Konami code easter egg - translates symbols to English
    const secret = ['ArrowUp','ArrowUp','ArrowDown','ArrowDown','ArrowLeft','ArrowRight','ArrowLeft','ArrowRight'];
    let combo: string[] = [];
    const handler = (e: KeyboardEvent) => {
      combo.push(e.code);
      if (combo.length > secret.length) combo.shift();
      if (combo.join(',') === secret.join(',')) {
        console.log('%c🎮 KONAMI CODE ACTIVATED! 🎮', 'color: #eab308; font-size: 20px; font-weight: bold;');
        console.log('%c    _______________\n   /               \\\n  /  WINGS OF       \\\n |   DEFIANCE        |\n  \\  UNLOCKED!      /\n   \\_______________/', 'color: #22c55e; font-family: monospace;');
        console.log('%cMessage translated from Aurebesh!', 'color: #22c55e;');
        setIsTranslated(true);
        setTimeout(() => setIsTranslated(false), 5000);
      }
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, []);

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
              src="/rpcd/images/ra.png"
              alt="Rebel Alliance"
              className="w-12 h-12 shrink-0 cursor-pointer hover:opacity-80 transition-opacity"
              onClick={() => navigate('/wings-of-defiance')}
              title="View Wings of Defiance Campaign"
            />
            <div className="flex-1">
              <h1 className="font-heading text-4xl text-yellow-500 mb-2">
                {title}
              </h1>
              <p className="text-stone-400 font-mono text-sm">
                CLASSIFIED // ALLIANCE EYES ONLY
              </p>
            </div>
            {/* Easter Egg Message - Always visible, translates on Konami code */}
            {showEasterEgg && (
              <div className={`mt-2 text-center text-yellow-300 transition-all duration-500 ${isTranslated ? 'font-heading' : 'font-symbols'}`}>
                Secret Wings of Defiance unlocked! May the Force be with you.
              </div>
            )}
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
