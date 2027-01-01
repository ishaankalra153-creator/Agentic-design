export function tokenRows(json: object): Array<[string, string]>;
export function expand(text: string, read: (path: string) => string, pages?: Array<{ path: string; title: string; group: string }>): string;
