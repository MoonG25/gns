declare module 'jest-axe' {
  export type AxeViolation = {
    id: string;
  };

  export type AxeResults = {
    violations: AxeViolation[];
  };

  export function axe(
    container: Element | DocumentFragment,
    options?: unknown,
  ): Promise<AxeResults>;
}
