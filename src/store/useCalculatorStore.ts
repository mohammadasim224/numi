import { create } from 'zustand';
import { calculator, CalculationResult } from '../lib/calculator';

export interface HistoryItem {
  id: string;
  input: string;
  result: string;
  type: CalculationResult['type'];
  timestamp: Date;
}

interface CalculatorState {
  input: string;
  result: CalculationResult;
  history: HistoryItem[];
  isDarkMode: boolean;
  showHistory: boolean;

  setInput: (input: string) => void;
  calculate: () => void;
  clearInput: () => void;
  toggleTheme: () => void;
  toggleHistory: () => void;
  loadHistoryItem: (item: HistoryItem) => void;
  clearHistory: () => void;
  clearVariables: () => void;
}

export const useCalculatorStore = create<CalculatorState>((set, get) => ({
  input: '',
  result: { result: '', type: 'number' },
  history: [],
  isDarkMode: false,
  showHistory: false,

  setInput: (input: string) => {
    set({ input });
    // Auto-calculate as user types
    const result = calculator.parse(input);
    set({ result });
  },

  calculate: () => {
    const { input } = get();
    if (!input.trim()) return;

    const result = calculator.parse(input);
    
    // Add to history if successful
    if (result.type !== 'error' && result.result) {
      const historyItem: HistoryItem = {
        id: Date.now().toString(),
        input,
        result: result.result,
        type: result.type,
        timestamp: new Date(),
      };

      set((state) => ({
        history: [historyItem, ...state.history].slice(0, 50), // Keep last 50 items
      }));
    }

    set({ result });
  },

  clearInput: () => {
    set({ input: '', result: { result: '', type: 'number' } });
  },

  toggleTheme: () => {
    set((state) => {
      const newDarkMode = !state.isDarkMode;
      // Update document class for Tailwind dark mode
      if (newDarkMode) {
        document.documentElement.classList.add('dark');
      } else {
        document.documentElement.classList.remove('dark');
      }
      return { isDarkMode: newDarkMode };
    });
  },

  toggleHistory: () => {
    set((state) => ({ showHistory: !state.showHistory }));
  },

  loadHistoryItem: (item: HistoryItem) => {
    set({ input: item.input });
    const result = calculator.parse(item.input);
    set({ result });
  },

  clearHistory: () => {
    set({ history: [] });
  },

  clearVariables: () => {
    calculator.clearVariables();
  },
}));
