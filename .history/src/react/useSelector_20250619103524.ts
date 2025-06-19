import { useSyncExternalStore } from 'react';
import { useStore } from './useStore';

export function useSelector<TSelected>(selector: (state: any) => TSelected): TSelected {
    const store = useStore();

    return useSyncExternalStore(
        store.subscribe,
        () => selector(store.getState()),
        () => selector(store.getState()) // for SSR compatibility
    );
}
