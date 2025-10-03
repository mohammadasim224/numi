import { useEffect } from 'react';
import { Header } from './components/Header';
import { CalculatorInput } from './components/CalculatorInput';
import { ResultDisplay } from './components/ResultDisplay';
import { History } from './components/History';
import { Examples } from './components/Examples';
import { useCalculatorStore } from './store/useCalculatorStore';

function App() {
  const { isDarkMode } = useCalculatorStore();

  useEffect(() => {
    // Initialize theme based on system preference
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    if (prefersDark && !isDarkMode) {
      useCalculatorStore.getState().toggleTheme();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="container mx-auto max-w-4xl">
        <div className="bg-white dark:bg-gray-800 shadow-xl min-h-screen">
          <Header />
          
          <main>
            <CalculatorInput />
            <ResultDisplay />
            <Examples />
            <History />
          </main>

          <footer className="border-t border-gray-200 dark:border-gray-800 px-6 py-4 text-center text-sm text-gray-500 dark:text-gray-400">
            <p>
              Natural Language Calculator • Built with React + TypeScript + Vite
            </p>
          </footer>
        </div>
      </div>
    </div>
  );
}

export default App;
