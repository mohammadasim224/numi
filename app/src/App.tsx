import { useEffect, useState } from 'react';
import { useThemeStore } from './store/theme';

export default function App() {
  const [input, setInput] = useState('');
  const theme = useThemeStore((s) => s.theme);
  const toggle = useThemeStore((s) => s.toggle);

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') root.classList.add('dark');
    else root.classList.remove('dark');
  }, [theme]);
  return (
    <div className="min-h-screen bg-background text-foreground">
      <div className="max-w-2xl mx-auto py-10 px-4">
        <header className="flex items-center justify-between mb-8">
          <h1 className="text-xl font-semibold">Natural Language Calculator</h1>
          <button onClick={toggle} className="px-3 py-1 rounded border">Toggle Theme</button>
        </header>
        <main className="space-y-4">
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="e.g. 2 cups in ml, 5 + 3 * 2, today + 2 weeks"
            className="w-full text-lg px-4 py-3 rounded border outline-none focus:ring"
          />
          <div className="p-4 rounded border bg-card">
            <div className="text-sm text-muted-foreground mb-1">Result</div>
            <div className="text-2xl font-medium">—</div>
          </div>
        </main>
      </div>
    </div>
  );
}
