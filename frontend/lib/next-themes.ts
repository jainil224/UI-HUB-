/**
 * Minimal next-themes compatibility shim for Vite (no Next.js runtime in UI HUB).
 * AnimatedFlow wraps useTheme() in try/catch and falls back to document class,
 * data-theme / data-mode, localStorage and system preference detection.
 */
export interface ThemeContextValue {
    theme: string | undefined;
    resolvedTheme: string | undefined;
    setTheme: (theme: string) => void;
    themes: string[];
    forcedTheme: string | undefined;
    systemTheme: 'light' | 'dark' | undefined;
}

export function useTheme(): ThemeContextValue {
    return {
        theme: undefined,
        resolvedTheme: undefined,
        setTheme: () => undefined,
        themes: [],
        forcedTheme: undefined,
        systemTheme: undefined,
    };
}
