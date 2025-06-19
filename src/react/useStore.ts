import { useContext } from 'react';
import { StoreContext } from './StoreContext';

export function useStore() {
    const store = useContext(StoreContext);
    if (!store) throw new Error('Store not found. Did you forget <Provider>?');
    return store;
}
