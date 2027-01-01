import { createContext, useContext, type ReactNode } from 'react';

export type Platform = 'ios' | 'android';

const PlatformContext = createContext<Platform>('ios');

export type PlatformProviderProps = { platform: Platform; children: ReactNode };

/** Sets the platform for every mobile component below it. */
export function PlatformProvider({ platform, children }: PlatformProviderProps) {
  return <PlatformContext.Provider value={platform}>{children}</PlatformContext.Provider>;
}

/** The nearest platform, unless one is passed in. Defaults to `ios`. */
export function usePlatform(override?: Platform): Platform {
  const inherited = useContext(PlatformContext);
  return override ?? inherited;
}
