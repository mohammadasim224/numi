declare module 'convert-units' {
  export interface Unit {
    abbr: string;
    measure: string;
    system: string;
    unit: any;
  }

  export interface Converter {
    from(from: string): this;
    to(to: string): number;
    toBest(options?: { exclude?: string[] }): { val: number; unit: string; plural?: string };
    getUnit(abbr: string): Unit;
    describe(abbr: string): Unit;
    list(measure?: string): Unit[];
    measures(): string[];
    possibilities(measure?: string): string[];
  }

  export default function configureMeasurements<T>(
    measures: T
  ): (value: number) => Converter;

  export const allMeasures: any;
}
