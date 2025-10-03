import React from 'react';
import { useCalculatorStore } from '../store/useCalculatorStore';

export const Header: React.FC = () => {
  const { isDarkMode, toggleTheme, showHistory, toggleHistory } = useCalculatorStore();

  return (
    <header className="border-b border-gray-200 dark:border-gray-800">
      <div className="container mx-auto px-6 py-4 flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className="text-3xl">🧮</div>
          <div>
            <h1 className="text-2xl font-bold text-gray-900 dark:text-gray-100">
              Natural Language Calculator
            </h1>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              Calculate with words
            </p>
          </div>
        </div>
        
        <div className="flex items-center space-x-4">
          {/* History Toggle */}
          <button
            onClick={toggleHistory}
            className={`p-2 rounded-lg transition-colors ${
              showHistory
                ? 'bg-primary-100 dark:bg-primary-900 text-primary-600 dark:text-primary-400'
                : 'hover:bg-gray-100 dark:hover:bg-gray-800'
            }`}
            title="Toggle History"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </button>

          {/* Theme Toggle */}
          <button
            onClick={toggleTheme}
            className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
            title={isDarkMode ? 'Light Mode' : 'Dark Mode'}
          >
            {isDarkMode ? (
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
              </svg>
            ) : (
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
              </svg>
            )}
          </button>

          {/* Help Button */}
          <button
            className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
            title="Help"
            onClick={() => {
              alert(`Natural Language Calculator Help

Examples:
• 2 + 2
• 100 meters to feet
• 20% of 500
• today + 2 weeks
• 0x1F (hex to decimal)
• 0b1010 (binary to decimal)
• x = 100 (variable assignment)
• x * 2 (use variable)

Supported:
✓ Basic math (+, -, *, /, ^, %)
✓ Unit conversions
✓ Date operations
✓ Percentage calculations
✓ Variables (x = value)
✓ Previous result (ans, prev)
✓ Number systems (binary, hex, octal)`);
            }}
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </button>
        </div>
      </div>
    </header>
  );
};
