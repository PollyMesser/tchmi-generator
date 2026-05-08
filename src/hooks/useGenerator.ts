import { useMemo } from 'react';
import type { PageConfig } from '../types/config';
import { generateContent } from '../generators/contentGenerator';

export function useGenerator(config: PageConfig): string {
  return useMemo(() => {
    try {
      return generateContent(config);
    } catch (e) {
      return `<!-- Generierungsfehler: ${String(e)} -->`;
    }
  }, [config]);
}
