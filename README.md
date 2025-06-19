# Building Redux From Scratch

A minimal, optimized Redux-like state management library built from scratch with TypeScript support.

## Features

- ✅ **Core Redux functionality**: Store, reducers, actions, dispatch
- ✅ **Middleware support**: Custom middleware with enhanced typing
- ✅ **Thunk actions**: Async action support
- ✅ **React integration**: Hooks for easy React integration
- ✅ **Performance optimizations**: Batching, memoization, equality checks
- ✅ **TypeScript support**: Full type safety
- ✅ **Action creators**: Utility functions for creating actions
- ✅ **Combined reducers**: Support for splitting reducers
- ✅ **Logger middleware**: Built-in debugging support

## Installation

```bash
npm install building-redux-from-scratch
```

## Basic Usage

### Creating a Store

```typescript
import { createStore, applyMiddleware, createLogger } from 'building-redux-from-scratch';

// Define your state type
interface AppState {
  counter: number;
  user: { name: string; isLoggedIn: boolean };
}

// Define your action types
type AppAction = 
  | { type: 'INCREMENT'; payload?: number }
  | { type: 'DECREMENT'; payload?: number }
  | { type: 'SET_USER'; payload: { name: string; isLoggedIn: boolean } };

// Create your reducer
function appReducer(state: AppState, action: AppAction): AppState {
  switch (action.type) {
    case 'INCREMENT':
      return { ...state, counter: state.counter + (action.payload || 1) };
    case 'DECREMENT':
      return { ...state, counter: state.counter - (action.payload || 1) };
    case 'SET_USER':
      return { ...state, user: action.payload };
    default:
      return state;
  }
}

// Create store with middleware
const store = createStore(
  appReducer,
  { counter: 0, user: { name: '', isLoggedIn: false } },
  applyMiddleware(createLogger())
);
```

### React Integration

```typescript
import React from 'react';
import { Provider, useSelector, useDispatch, shallowEqual } from 'building-redux-from-scratch';

function App() {
  return (
    <Provider store={store}>
      <Counter />
      <UserInfo />
    </Provider>
  );
}

function Counter() {
  const counter = useSelector((state: AppState) => state.counter);
  const dispatch = useDispatch();
  
  return (
    <div>
      <h2>Counter: {counter}</h2>
      <button onClick={() => dispatch({ type: 'INCREMENT' })}>+</button>
      <button onClick={() => dispatch({ type: 'DECREMENT' })}>-</button>
    </div>
  );
}

function UserInfo() {
  // Use shallowEqual for performance optimization
  const user = useSelector(
    (state: AppState) => state.user,
    shallowEqual
  );
  const dispatch = useDispatch();
  
  return (
    <div>
      <h3>User: {user.name || 'Not logged in'}</h3>
      <button 
        onClick={() => dispatch({ 
          type: 'SET_USER', 
          payload: { name: 'John Doe', isLoggedIn: true } 
        })}
      >
        Login
      </button>
    </div>
  );
}
```

### Action Creators

```typescript
import { createAction, createAsyncAction } from 'building-redux-from-scratch';

// Simple action creator
const increment = createAction('INCREMENT');
const decrement = createAction('DECREMENT');
const setUser = createAction('SET_USER');

// Usage
dispatch(increment(5)); // { type: 'INCREMENT', payload: 5 }
dispatch(setUser({ name: 'John', isLoggedIn: true }));

// Async action creator
const fetchUser = createAsyncAction('FETCH_USER', async (userId: string) => {
  const response = await fetch(`/api/users/${userId}`);
  return response.json();
});

// Usage
dispatch(fetchUser('123')); // Dispatches PENDING, FULFILLED, or REJECTED
```

### Combined Reducers

```typescript
import { combineReducers } from 'building-redux-from-scratch';

function counterReducer(state = 0, action: AppAction) {
  switch (action.type) {
    case 'INCREMENT': return state + (action.payload || 1);
    case 'DECREMENT': return state - (action.payload || 1);
    default: return state;
  }
}

function userReducer(state = { name: '', isLoggedIn: false }, action: AppAction) {
  switch (action.type) {
    case 'SET_USER': return action.payload;
    default: return state;
  }
}

const rootReducer = combineReducers({
  counter: counterReducer,
  user: userReducer
});
```

### Thunk Actions

```typescript
import { ThunkAction } from 'building-redux-from-scratch';

// Async thunk action
const fetchUserData = (userId: string): ThunkAction<AppState, AppAction> => {
  return async (dispatch, getState) => {
    try {
      dispatch({ type: 'FETCH_USER_PENDING' });
      const user = await fetch(`/api/users/${userId}`).then(r => r.json());
      dispatch({ type: 'SET_USER', payload: user });
    } catch (error) {
      dispatch({ type: 'FETCH_USER_ERROR', payload: error.message });
    }
  };
};

// Usage
dispatch(fetchUserData('123'));
```

### Custom Middleware

```typescript
import { Middleware } from 'building-redux-from-scratch';

// Custom middleware
const analyticsMiddleware: Middleware<AppState, AppAction> = store => next => action => {
  // Log analytics before action
  console.log('Analytics:', action.type, action);
  
  const result = next(action);
  
  // Log analytics after action
  console.log('State after action:', store.getState());
  
  return result;
};

// Apply middleware
const store = createStore(
  appReducer,
  initialState,
  applyMiddleware(analyticsMiddleware, createLogger())
);
```

## Performance Optimizations

### 1. **Batching Updates**
The store automatically batches listener notifications to prevent excessive re-renders.

### 2. **Memoized Selectors**
Use the `equalityFn` parameter in `useSelector` for custom equality checks:

```typescript
// Shallow equality (default for objects)
const user = useSelector(
  state => state.user,
  shallowEqual
);

// Deep equality for nested objects
const deepUser = useSelector(
  state => state.user,
  deepEqual
);

// Custom equality
const expensiveData = useSelector(
  state => state.expensiveData,
  (prev, next) => prev.id === next.id && prev.value === next.value
);
```

### 3. **Error Handling**
The store includes built-in error handling for listeners and reducers.

## API Reference

### Core Functions

- `createStore<S, A>(reducer, preloadedState, enhancer?)` - Creates a store
- `applyMiddleware(...middlewares)` - Applies middleware to the store
- `compose(...functions)` - Composes functions from right to left

### React Hooks

- `useStore()` - Gets the store instance
- `useDispatch()` - Gets the dispatch function
- `useSelector<T>(selector, equalityFn?)` - Selects state with optional equality check

### Utilities

- `createAction<T>(type)` - Creates action creators
- `createAsyncAction<T>(type, asyncFn)` - Creates async action creators
- `combineReducers(reducers)` - Combines multiple reducers
- `shallowEqual(objA, objB)` - Shallow equality check
- `deepEqual(objA, objB)` - Deep equality check
- `createLogger(options?)` - Creates logger middleware

## TypeScript Support

The library is built with TypeScript and provides full type safety:

```typescript
// Fully typed store
const store = createStore<AppState, AppAction>(reducer, initialState);

// Typed selectors
const counter = useSelector<number>((state: AppState) => state.counter);

// Typed actions
const increment = createAction<'INCREMENT'>('INCREMENT');
```

## License

MIT