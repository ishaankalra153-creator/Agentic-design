export function cx(...parts: Array<string | false | null | undefined>): string {
  return parts.filter(Boolean).join(' ');
}

/** Merge a fixed class with Base UI's `className`, which may be a function of state. */
export function mergeClass<State>(base: string, className?: string | ((state: State) => string | undefined)) {
  return typeof className === 'function' ? (state: State) => cx(base, className(state)) : cx(base, className);
}
