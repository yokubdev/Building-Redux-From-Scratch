import React from 'react';
import { Store } from '../createStore';
import { StoreContext } from './StoreContext';

interface ProviderProps {
    store: Store<any, any>;
    children: React.ReactNode;
}

export function Provider({ store, children }: ProviderProps) {
    return <StoreContext.Provider value={store}>{children}</StoreContext.Provider>;
}
