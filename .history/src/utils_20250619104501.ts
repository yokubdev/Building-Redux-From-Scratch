import { Action, ThunkAction, Store } from './createStore';

// Action creator factory
export function createAction<T extends string>(type: T) {
    return function createActionCreator<P = void>(payload?: P) {
        return { type, payload } as Action<T> & { payload: P };
    };
}

// Async action creator
export function createAsyncAction<T extends string, P = any, R = any>(
    type: T,
    asyncFn: (payload: P) => Promise<R>
) {
    return function createAsyncActionCreator(payload: P): ThunkAction<any, Action<any>> {
        return async (dispatch, getState) => {
            try {
                dispatch({ type: `${type}_PENDING`, payload } as Action<any>);
                const result = await asyncFn(payload);
                dispatch({ type: `${type}_FULFILLED`, payload: result } as Action<any>);
                return result;
            } catch (error) {
                dispatch({ type: `${type}_REJECTED`, payload: error } as Action<any>);
                throw error;
            }
        };
    };
}

// Combine reducers utility
export function combineReducers<S extends Record<string, any>, A extends Action>(
    reducers: { [K in keyof S]: (state: S[K], action: A) => S[K] }
) {
    return function combinedReducer(state: S, action: A): S {
        const nextState = {} as S;
        let hasChanged = false;

        Object.keys(reducers).forEach(key => {
            const reducer = reducers[key as keyof S];
            const previousStateForKey = state[key as keyof S];
            const nextStateForKey = reducer(previousStateForKey, action);

            nextState[key as keyof S] = nextStateForKey;
            hasChanged = hasChanged || nextStateForKey !== previousStateForKey;
        });

        return hasChanged ? nextState : state;
    };
}

// Enhanced dispatch with better typing
export function createDispatch<S, A extends Action>(store: Store<S, A>) {
    return function dispatch(action: A | ThunkAction<S, A>): A {
        return store.dispatch(action);
    };
}

// State selector utilities
export function shallowEqual(objA: any, objB: any): boolean {
    if (objA === objB) return true;
    if (objA == null || objB == null) return false;
    if (typeof objA !== 'object' || typeof objB !== 'object') return false;

    const keysA = Object.keys(objA);
    const keysB = Object.keys(objB);

    if (keysA.length !== keysB.length) return false;

    for (const key of keysA) {
        if (!objB.hasOwnProperty(key) || objA[key] !== objB[key]) {
            return false;
        }
    }

    return true;
}

// Deep equality check
export function deepEqual(objA: any, objB: any): boolean {
    if (objA === objB) return true;
    if (objA == null || objB == null) return false;
    if (typeof objA !== 'object' || typeof objB !== 'object') return false;

    const keysA = Object.keys(objA);
    const keysB = Object.keys(objB);

    if (keysA.length !== keysB.length) return false;

    for (const key of keysA) {
        if (!objB.hasOwnProperty(key)) return false;
        if (!deepEqual(objA[key], objB[key])) return false;
    }

    return true;
} 