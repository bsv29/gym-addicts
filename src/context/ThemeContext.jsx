import { createContext, useContext, useEffect, useState } from 'react';
import { storage } from '../services/storage';

const ThemeContext = createContext(null);

export function ThemeProvider({ children }) {
  const [dark, setDark] = useState(() => storage.get('dark', false));
  useEffect(() => {
    document.documentElement.classList.toggle('dk', dark);
    storage.set('dark', dark);
  }, [dark]);
  return <ThemeContext.Provider value={{ dark, toggle: () => setDark((d) => !d) }}>{children}</ThemeContext.Provider>;
}
export const useTheme = () => useContext(ThemeContext);
