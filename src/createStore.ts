export interface Action<T = any> {
    type: T;
    [key: string]: any;
}

export type Reducer<S, A extends Action = Action> = (state: S, action: A) => S;

export interface Store<S, A extends Action> {
    getState: () => S;
    dispatch: (action: A | ThunkAction<S, A>) => A;
    subscribe: (listener: () => void) => () => void;
}

export type ThunkAction<S, A extends Action> = (dispatch: Store<S, A>["dispatch"], getState: () => S) => void;

export type StoreCreator<S, A extends Action> = (
    reducer: Reducer<S, A>,
    preloadedState: S,
    enhancer?: (createStore: StoreCreator<S, A>) => StoreCreator<S, A>
) => Store<S, A>;

export function createStore<S, A extends Action>(
    reducer: Reducer<S, A>,
    preloadedState: S,
    enhancer?: (createStore: StoreCreator<S, A>) => StoreCreator<S, A>
): Store<S, A> {
    if (enhancer) {
        return enhancer(createStore)(reducer, preloadedState);
    }

    let state = preloadedState;
    let listeners: Array<() => void> = [];
    let isDispatching = false;
    let isSubscribed = true;

    function getState(): S {
        if (isDispatching) {
            throw new Error('You may not call store.getState() while the reducer is executing.');
        }
        return state;
    }

    function subscribe(listener: () => void): () => void {
        if (isDispatching) {
            throw new Error('You may not call store.subscribe() while the reducer is executing.');
        }

        let isSubscribed = true;
        listeners.push(listener);
        
        return () => {
            if (!isSubscribed) return;
            isSubscribed = false;
            listeners = listeners.filter(l => l !== listener);
        };
    }

    function dispatch(action: A | ThunkAction<S, A>): A {
        if (isDispatching) {
            throw new Error('Reducers may not dispatch actions.');
        }

        try {
            isDispatching = true;
            
            if (typeof action === 'function') {
                action(dispatch, getState);
                return { type: '@@THUNK' } as A;
            }
            
            state = reducer(state, action);
        } finally {
            isDispatching = false;
        }

        // Batch listener notifications
        if (isSubscribed) {
            const currentListeners = listeners.slice();
            currentListeners.forEach(listener => {
                try {
                    listener();
                } catch (error) {
                    console.error('Error in store listener:', error);
                }
            });
        }

        return action;
    }

    dispatch({ type: '@@INIT' } as A);

    return { getState, dispatch, subscribe };
}
