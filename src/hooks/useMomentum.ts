import { useContext } from 'react';
import { MomentumContext, type MomentumContextValue } from '@/context/MomentumContext';

export function useMomentum(): MomentumContextValue {
  const ctx = useContext(MomentumContext);
  if (!ctx) {
    throw new Error('useMomentum must be used within a <MomentumProvider>');
  }
  return ctx;
}
