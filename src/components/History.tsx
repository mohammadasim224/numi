import React from 'react';
import { useCalculatorStore } from '../store/useCalculatorStore';
import { formatDistanceToNow } from 'date-fns';

export const History: React.FC = () => {
  const { history, showHistory, loadHistoryItem, clearHistory } = useCalculatorStore();

  if (!showHistory) return null;

  return (
    <div className="border-t border-gray-200 dark:border-gray-800 max-h-[400px] overflow-y-auto">
      <div className="px-6 py-3 bg-gray-50 dark:bg-gray-800 flex items-center justify-between sticky top-0 z-10">
        <h3 className="font-semibold text-gray-700 dark:text-gray-300">
          History
        </h3>
        {history.length > 0 && (
          <button
            onClick={clearHistory}
            className="text-sm text-red-600 dark:text-red-400 hover:underline"
          >
            Clear All
          </button>
        )}
      </div>

      {history.length === 0 ? (
        <div className="px-6 py-8 text-center text-gray-400 dark:text-gray-600">
          No history yet. Start calculating!
        </div>
      ) : (
        <div>
          {history.map((item) => (
            <div
              key={item.id}
              onClick={() => loadHistoryItem(item)}
              className="history-item"
            >
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="text-sm text-gray-600 dark:text-gray-400 mb-1">
                    {item.input}
                  </div>
                  <div className="flex items-center space-x-2">
                    <span className="text-xs">
                      {item.type === 'unit' && '📏'}
                      {item.type === 'date' && '📅'}
                      {item.type === 'number' && '='}
                    </span>
                    <span className="font-semibold text-primary-600 dark:text-primary-400">
                      {item.result}
                    </span>
                  </div>
                </div>
                <div className="text-xs text-gray-400 dark:text-gray-600 ml-4">
                  {formatDistanceToNow(item.timestamp, { addSuffix: true })}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
