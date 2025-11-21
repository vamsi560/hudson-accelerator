/**
 * File Purpose:
 * Common utility service for helper functions (signals-first)
 */
import { Injectable } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class UtilsService {
  // Example: debounce function
  debounce<T extends (...args: any[]) => void>(fn: T, wait: number) {
    let timeout: any;
    return (...args: Parameters<T>) => {
      clearTimeout(timeout);
      timeout = setTimeout(() => fn(...args), wait);
    };
  }

  // Deep clone: rely on structuredClone (Chrome 128+/modern browsers) for richer type support.
  deepClone<T>(obj: T): T {
    return structuredClone(obj);
  }

  // Add more utility functions as needed
}
