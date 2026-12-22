import { useEffect, useSyncExternalStore } from 'react';

const THEME_CHANGE_EVENT = 'themechange';

function getPreferredTheme() {
  const storedTheme = localStorage.getItem('theme');

  if (storedTheme === 'dark' || storedTheme === 'light') {
    return storedTheme;
  }

  return window.matchMedia('(prefers-color-scheme: dark)').matches
    ? 'dark'
    : 'light';
}

function subscribe(onStoreChange) {
  const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');

  mediaQuery.addEventListener('change', onStoreChange);
  window.addEventListener('storage', onStoreChange);
  window.addEventListener(THEME_CHANGE_EVENT, onStoreChange);

  return () => {
    mediaQuery.removeEventListener('change', onStoreChange);
    window.removeEventListener('storage', onStoreChange);
    window.removeEventListener(THEME_CHANGE_EVENT, onStoreChange);
  };
}

function getSnapshot() {
  return getPreferredTheme() === 'dark';
}

function getServerSnapshot() {
  return false;
}

export default function useDarkMode() {
  const darkMode = useSyncExternalStore(
    subscribe,
    getSnapshot,
    getServerSnapshot,
  );

  useEffect(() => {
    const theme = darkMode ? 'dark' : 'light';
    document.documentElement.classList.toggle('dark', darkMode);

    if (!localStorage.getItem('theme')) {
      localStorage.setItem('theme', theme);
    }
  }, [darkMode]);

  const toggleDarkMode = () => {
    const nextTheme = darkMode ? 'light' : 'dark';
    localStorage.setItem('theme', nextTheme);
    window.dispatchEvent(new Event(THEME_CHANGE_EVENT));
  };

  return [darkMode, toggleDarkMode];
}
