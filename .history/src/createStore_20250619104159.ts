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

    function getState(): S {
        return state;
    }

    function subscribe(listener: () => void): () => void {
        listeners.push(listener);
        return () => {
            listeners = listeners.filter(l => l !== listener);
        };
    }

    function dispatch(action: A | ThunkAction<S, A>): A {
        if (typeof action === 'function') {
            action(dispatch, getState);
            return { type: '@@THUNK' } as A;
        }
        state = reducer(state, action);
        listeners.forEach(listener => listener());
        return action;
    }

    dispatch({ type: '@@INIT' } as A);

    return { getState, dispatch, subscribe };
}
