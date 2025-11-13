let uid = 0;

/**
 * Generates a simple incremental id useful for ARIA relationships.
 */
export const createId = (prefix = 'pnc'): string => {
  uid += 1;
  return `${prefix}-${uid}`;
};
