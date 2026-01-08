export function combineReducers(reducers){
  return function rootReducer(state = {},action){
    const nextState = {}
    for (const key in reducers) {
      const reducer = reducers[key]
      nextState[key] = reducer(state[key],action)
    }
    return nextState;
  }
}

const ConfigureStore = (reducer) => {
  let state;
  let listeners = [];

  const getState = () => {
    return state;
  };

  const subscribe = (listener) => {
    listeners.push(listener);
    return function() {
         listeners = listeners.filter((registeredListeners) => registeredListeners !== listener)
    }
  };

  const dispatch = (action) => { 
    state = reducer(state,action)
    listeners.forEach((registeredListeners) => registeredListeners());
  };

  return {
    getState,
    subscribe,
    dispatch,
  };
};

export default ConfigureStore;

/* 

- forof vs forin in javascript 
- root function in js ? 
- is forof not iterable on objects

*/

/* 
Q. why forof not working for Objects iteration ? 
- for...of only works on iterables like arrays, strings, Maps, Sets, etc.But reducers in your custom combineReducers is likely an object...
- for...in is designed for enumerating keys in an object

*/