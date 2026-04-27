import { useContext } from 'react';
import { StoreContext } from '@user/context/StoreContext';

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error('useStore must be used within StoreProvider');
  return ctx;
}
