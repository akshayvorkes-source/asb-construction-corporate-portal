import { useEffect } from 'react';
export function useTheme() {
  const isDark = true;
  useEffect(() => {
    // Ensure dark class is always present for shadcn/ui components
    document.documentElement.classList.add('dark');
  }, []);
  const toggleTheme = () => {
    // No-op for permanent dark mode
  };
  return { isDark, toggleTheme };
}