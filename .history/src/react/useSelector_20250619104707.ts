import { useSyncExternalStore, useRef, useCallback } from 'react';
import { useStore } from './useStore';

export function useSelector<TSelected>(
    selector: (state: any) => TSelected,
    equalityFn?: (left: TSelected, right: TSelected) => boolean
): TSelected {
    const store = useStore();
    const lastSelectedState = useRef<TSelected | undefined>(undefined);
    
    const selectedState = useCallback(() => {
        const state = store.getState();
        const selected = selector(state);
        
        if (equalityFn && lastSelectedState.current !== undefined) {
            if (equalityFn(lastSelectedState.current, selected)) {
                return lastSelectedState.current;
            }
        }
        
        lastSelectedState.current = selected;
        return selected;
    }, [store, selector, equalityFn]);

    return useSyncExternalStore(
        store.subscribe,
        selectedState,
        selectedState // for SSR compatibility
    );
}
