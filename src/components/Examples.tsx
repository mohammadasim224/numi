import React from 'react';
import { useCalculatorStore } from '../store/useCalculatorStore';

const examples = [
  { label: '100 meters to feet', category: 'Units' },
  { label: '20% of 500', category: 'Percentage' },
  { label: 'today + 2 weeks', category: 'Dates' },
  { label: '0xFF', category: 'Hex' },
  { label: '2^8', category: 'Math' },
  { label: 'sqrt(144)', category: 'Math' },
];

export const Examples: React.FC = () => {
  const { setInput, input } = useCalculatorStore();

  // Only show examples when input is empty
  if (input) return null;

  return (
    <div className="px-6 py-6">
      <h3 className="text-sm font-semibold text-gray-500 dark:text-gray-400 mb-3">
        Try these examples:
      </h3>
      <div className="flex flex-wrap gap-2">
        {examples.map((example, index) => (
          <button
            key={index}
            onClick={() => setInput(example.label)}
            className="px-4 py-2 bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 rounded-lg text-sm transition-colors group"
          >
            <span className="text-xs text-gray-500 dark:text-gray-400 block mb-1">
              {example.category}
            </span>
            <span className="text-gray-700 dark:text-gray-300 font-mono">
              {example.label}
            </span>
          </button>
        ))}
      </div>

      <div className="mt-6 p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
        <h4 className="text-sm font-semibold text-blue-900 dark:text-blue-300 mb-2">
          💡 Quick Tips
        </h4>
        <ul className="text-sm text-blue-800 dark:text-blue-400 space-y-1">
          <li>• Use natural language: "5 kilometers to miles"</li>
          <li>• Store values: "x = 100" then use "x * 2"</li>
          <li>• Reference previous result with "ans" or "prev"</li>
          <li>• Press Esc to clear</li>
        </ul>
      </div>
    </div>
  );
};
