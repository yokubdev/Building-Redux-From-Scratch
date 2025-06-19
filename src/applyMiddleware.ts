import { compose } from './compose';
import { Action, Store, ThunkAction } from './createStore';

export type Middleware<S, A extends Action> =
    (store: Pick<Store<S, A>, 'dispatch' | 'getState'>) =>
        (next: (action: A | ThunkAction<S, A>) => A) =>
            (action: A | ThunkAction<S, A>) => A;

export function applyMiddleware<S, A extends Action>(...middlewares: Middleware<S, A>[]) {
    return (createStore: any) => (reducer: any, preloadedState: S) => {
        const store: Store<S, A> = createStore(reducer, preloadedState);
        let dispatch = store.dispatch;
        const middlewareAPI = {
            getState: store.getState,
            dispatch: (action: A | ThunkAction<S, A>) => dispatch(action),
        };
        const chain = middlewares.map(middleware => middleware(middlewareAPI));
        dispatch = compose(...chain)(store.dispatch);
        return { ...store, dispatch };
    };
}

// Logger middleware
export function createLogger<S, A extends Action>(options?: {
    predicate?: (getState: () => S, action: A, prevState: S) => boolean;
    collapsed?: boolean;
    duration?: boolean;
    timestamp?: boolean;
    level?: 'log' | 'warn' | 'error';
}) {
    return function loggerMiddleware(store: Pick<Store<S, A>, 'dispatch' | 'getState'>) {
        return function(next: (action: A | ThunkAction<S, A>) => A) {
            return function(action: A | ThunkAction<S, A>): A {
                const prevState = store.getState();
                const startTime = Date.now();
                
                const result = next(action);
                
                const nextState = store.getState();
                const duration = Date.now() - startTime;
                
                if (options?.predicate && !options.predicate(store.getState, action as A, prevState)) {
                    return result;
                }
                
                const level = options?.level || 'log';
                const actionType = typeof action === 'function' ? 'THUNK' : action.type;
                const message = [
                    options?.timestamp ? `[${new Date().toISOString()}]` : '',
                    'action',
                    actionType,
                    options?.duration ? `@ ${duration}ms` : '',
                ].filter(Boolean).join(' ');
                
                if (console.groupCollapsed) {
                    console.groupCollapsed(message);
                    console.log('prev state', prevState);
                    console.log('action', action);
                    console.log('next state', nextState);
                    console.groupEnd();
                } else {
                    console.log(message);
                    console.log('prev state', prevState);
                    console.log('action', action);
                    console.log('next state', nextState);
                }
                
                return result;
            };
        };
    };
}
