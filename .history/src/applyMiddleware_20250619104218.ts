import { compose } from './compose';
import { Action, Store, ThunkAction } from './createStore';

export type Middleware<S, A extends Action> =
    (store: Pick<Store<S, A>, 'dispatch' | 'getState'>) =>
        (next: (action: A) => any) =>
            (action: A | any) => any;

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
