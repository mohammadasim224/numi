import React from 'react';
import { useCalculatorStore } from '../store/useCalculatorStore';

export const ResultDisplay: React.FC = () => {
  const { result } = useCalculatorStore();

  if (!result.result) {
    return (
      <div className="px-6 py-8 text-center">
        <p className="text-gray-400 dark:text-gray-600 text-lg">
          Start typing to see results...
        </p>
      </div>
    );
  }

  const isError = result.type === 'error';

  return (
    <div className="border-b border-gray-200 dark:border-gray-800">
      <div className={`result-display ${isError ? 'text-red-600 dark:text-red-400' : ''}`}>
        <div className="flex items-center space-x-3">
          {!isError && (
            <span className="text-2xl">
              {result.type === 'unit' && '📏'}
              {result.type === 'date' && '📅'}
              {result.type === 'number' && '='}
            </span>
          )}
          {isError && (
            <span className="text-2xl">⚠️</span>
          )}
          <span className="flex-1">{result.result}</span>
        </div>
      </div>
    </div>
  );
};
