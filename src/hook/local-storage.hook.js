import { useEffect, useState } from 'react';

function useLocalStorage(key, initialValue) {
  const [state, setState] = useState(() => {
    try {
      const storedValue = localStorage.getItem(key);
      return storedValue !== null ? JSON.parse(storedValue) : initialValue;
    } catch (error) {
      const storedValue = localStorage.getItem(key);
      return storedValue || initialValue;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(
        key,
        typeof state === 'object' ? JSON.stringify(state) : state
      );
    } catch (error) {
      console.warn(`Error setting localStorage key "${key}":`, error);
    }
  }, [key, state]);

  return [state, setState];
}

export default useLocalStorage;
