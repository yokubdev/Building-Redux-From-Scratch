import { createContext } from 'react';
import { Store } from '../createStore';

export const StoreContext = createContext<Store<any, any> | null>(null);
