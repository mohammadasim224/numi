import React, { useEffect, useRef } from 'react';
import { useCalculatorStore } from '../store/useCalculatorStore';

export const CalculatorInput: React.FC = () => {
  const { input, setInput, clearInput } = useCalculatorStore();
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    // Auto-focus input on mount
    inputRef.current?.focus();
  }, []);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Escape') {
      clearInput();
    }
  };

  return (
    <div className="relative border-b border-gray-200 dark:border-gray-800">
      <input
        ref={inputRef}
        type="text"
        value={input}
        onChange={(e) => setInput(e.target.value)}
        onKeyDown={handleKeyDown}
        placeholder="Type your calculation... (e.g., 100 meters to feet)"
        className="input-field"
        autoComplete="off"
        spellCheck="false"
      />
      
      {input && (
        <button
          onClick={clearInput}
          className="absolute right-4 top-1/2 transform -translate-y-1/2 p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
          title="Clear (Esc)"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      )}
    </div>
  );
};
