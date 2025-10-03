import { evaluate, format } from 'mathjs';
import configureMeasurements, { allMeasures } from 'convert-units';
import { addDays, addWeeks, addMonths, addYears, format as formatDate } from 'date-fns';

const convert = configureMeasurements(allMeasures);

export interface CalculationResult {
  result: string;
  type: 'number' | 'unit' | 'date' | 'error';
  original?: string;
}

export class NaturalLanguageCalculator {
  private variables: Map<string, number> = new Map();
  private previousResult: number | null = null;

  /**
   * Main parse method that processes natural language input
   */
  parse(input: string): CalculationResult {
    try {
      const trimmedInput = input.trim();
      if (!trimmedInput) {
        return { result: '', type: 'number' };
      }

      // Replace natural language operators
      const processedInput = this.replaceNaturalLanguage(trimmedInput);

      // Check for variable assignment
      if (this.isVariableAssignment(processedInput)) {
        return this.handleVariableAssignment(processedInput);
      }

      // Check for unit conversion
      const unitResult = this.tryUnitConversion(processedInput);
      if (unitResult) return unitResult;

      // Check for date operations
      const dateResult = this.tryDateOperation(processedInput);
      if (dateResult) return dateResult;

      // Check for percentage operations
      const percentResult = this.tryPercentageOperation(processedInput);
      if (percentResult) return percentResult;

      // Try standard mathematical expression
      return this.evaluateMathExpression(processedInput);

    } catch (error) {
      return {
        result: `Error: ${error instanceof Error ? error.message : 'Invalid expression'}`,
        type: 'error'
      };
    }
  }

  /**
   * Replace natural language operators with mathematical symbols
   */
  private replaceNaturalLanguage(input: string): string {
    let processed = input;
    
    // Remove common question phrases
    processed = processed.replace(/^(what is|how much is|calculate|compute)\s+/i, '');
    
    // Replace word operators
    const replacements: [RegExp, string][] = [
      [/\bplus\b/gi, '+'],
      [/\bminus\b/gi, '-'],
      [/\btimes\b/gi, '*'],
      [/\bmultiplied by\b/gi, '*'],
      [/\bdivided by\b/gi, '/'],
      [/\bover\b/gi, '/'],
      [/\bmod\b/gi, '%'],
      [/\bmodulo\b/gi, '%'],
      [/\bsquared\b/gi, '^2'],
      [/\bcubed\b/gi, '^3'],
      [/\bprev\b/gi, this.previousResult?.toString() || '0'],
      [/\bans\b/gi, this.previousResult?.toString() || '0'],
    ];

    for (const [pattern, replacement] of replacements) {
      processed = processed.replace(pattern, replacement);
    }

    return processed;
  }

  /**
   * Check if input is a variable assignment (e.g., "x = 100")
   */
  private isVariableAssignment(input: string): boolean {
    return /^[a-zA-Z]\w*\s*=\s*.+$/.test(input);
  }

  /**
   * Handle variable assignment
   */
  private handleVariableAssignment(input: string): CalculationResult {
    const match = input.match(/^([a-zA-Z]\w*)\s*=\s*(.+)$/);
    if (!match) {
      return { result: 'Invalid assignment', type: 'error' };
    }

    const [, varName, expression] = match;
    const result = this.evaluateMathExpression(expression);
    
    if (result.type !== 'error') {
      const numValue = parseFloat(result.result);
      if (!isNaN(numValue)) {
        this.variables.set(varName, numValue);
        return {
          result: `${varName} = ${result.result}`,
          type: 'number',
          original: input
        };
      }
    }

    return result;
  }

  /**
   * Try to parse and execute unit conversion
   */
  private tryUnitConversion(input: string): CalculationResult | null {
    // Match patterns like: "100 meters to feet", "5 kg in pounds", "32 fahrenheit as celsius"
    const patterns = [
      /^(\d+(?:\.\d+)?)\s*([a-zA-Z]+)\s+(?:to|in|as)\s+([a-zA-Z]+)$/i,
      /^(\d+(?:\.\d+)?)\s*([a-zA-Z]+)\s+to\s+([a-zA-Z]+)$/i,
      /^convert\s+(\d+(?:\.\d+)?)\s*([a-zA-Z]+)\s+to\s+([a-zA-Z]+)$/i,
    ];

    for (const pattern of patterns) {
      const match = input.match(pattern);
      if (match) {
        const [, value, fromUnit, toUnit] = match;
        try {
          const result = convert(parseFloat(value))
            .from(fromUnit.toLowerCase() as any)
            .to(toUnit.toLowerCase() as any);
          
          return {
            result: `${this.formatNumber(result)} ${toUnit}`,
            type: 'unit',
            original: input
          };
        } catch (error) {
          // If conversion fails, continue to next method
          return null;
        }
      }
    }

    return null;
  }

  /**
   * Try to parse date operations
   */
  private tryDateOperation(input: string): CalculationResult | null {
    const lowerInput = input.toLowerCase();
    
    // Match patterns like: "today + 2 weeks", "now + 3 days"
    const relativeDatePattern = /^(today|now)\s*([+-])\s*(\d+)\s+(day|days|week|weeks|month|months|year|years)$/i;
    const match = lowerInput.match(relativeDatePattern);
    
    if (match) {
      const [, , operator, amount, unit] = match;
      const today = new Date();
      const numAmount = parseInt(amount) * (operator === '-' ? -1 : 1);
      
      let resultDate: Date;
      switch (unit.toLowerCase()) {
        case 'day':
        case 'days':
          resultDate = addDays(today, numAmount);
          break;
        case 'week':
        case 'weeks':
          resultDate = addWeeks(today, numAmount);
          break;
        case 'month':
        case 'months':
          resultDate = addMonths(today, numAmount);
          break;
        case 'year':
        case 'years':
          resultDate = addYears(today, numAmount);
          break;
        default:
          return null;
      }
      
      return {
        result: formatDate(resultDate, 'PPP'),
        type: 'date',
        original: input
      };
    }

    return null;
  }

  /**
   * Try to parse percentage operations
   */
  private tryPercentageOperation(input: string): CalculationResult | null {
    // Match patterns like: "20% of 500", "150 as % of 200"
    const percentOfPattern = /^(\d+(?:\.\d+)?)\s*%\s+of\s+(\d+(?:\.\d+)?)$/i;
    const asPercentPattern = /^(\d+(?:\.\d+)?)\s+as\s+%\s+of\s+(\d+(?:\.\d+)?)$/i;
    
    let match = input.match(percentOfPattern);
    if (match) {
      const [, percent, value] = match;
      const result = (parseFloat(percent) / 100) * parseFloat(value);
      return {
        result: this.formatNumber(result),
        type: 'number',
        original: input
      };
    }

    match = input.match(asPercentPattern);
    if (match) {
      const [, value, total] = match;
      const result = (parseFloat(value) / parseFloat(total)) * 100;
      return {
        result: `${this.formatNumber(result)}%`,
        type: 'number',
        original: input
      };
    }

    return null;
  }

  /**
   * Evaluate mathematical expression
   */
  private evaluateMathExpression(input: string): CalculationResult {
    try {
      // Replace variables with their values
      let expression = input;
      this.variables.forEach((value, name) => {
        const regex = new RegExp(`\\b${name}\\b`, 'g');
        expression = expression.replace(regex, value.toString());
      });

      // Handle different number systems
      expression = this.convertNumberSystems(expression);

      const result = evaluate(expression);
      const formattedResult = this.formatNumber(result);
      
      // Store as previous result if it's a number
      if (typeof result === 'number') {
        this.previousResult = result;
      }

      return {
        result: formattedResult,
        type: 'number',
        original: input
      };
    } catch (error) {
      throw new Error('Invalid mathematical expression');
    }
  }

  /**
   * Convert different number systems (binary, hex, octal)
   */
  private convertNumberSystems(input: string): string {
    let processed = input;

    // Binary (0b prefix)
    processed = processed.replace(/0b([01]+)/gi, (_match, binary) => {
      return parseInt(binary, 2).toString();
    });

    // Hexadecimal (0x prefix)
    processed = processed.replace(/0x([0-9a-f]+)/gi, (_match, hex) => {
      return parseInt(hex, 16).toString();
    });

    // Octal (0o prefix)
    processed = processed.replace(/0o([0-7]+)/gi, (_match, octal) => {
      return parseInt(octal, 8).toString();
    });

    return processed;
  }

  /**
   * Format number for display
   */
  private formatNumber(value: any): string {
    if (typeof value === 'number') {
      // Use math.js format for better number formatting
      return format(value, { precision: 14 });
    }
    return String(value);
  }

  /**
   * Get all stored variables
   */
  getVariables(): Map<string, number> {
    return new Map(this.variables);
  }

  /**
   * Clear all variables
   */
  clearVariables(): void {
    this.variables.clear();
    this.previousResult = null;
  }

  /**
   * Get previous result
   */
  getPreviousResult(): number | null {
    return this.previousResult;
  }
}

export const calculator = new NaturalLanguageCalculator();
