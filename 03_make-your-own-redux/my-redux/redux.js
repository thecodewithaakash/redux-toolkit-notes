export const createStore = (reducer) => {
  let state;
  let listeners = [];

  const getState = () => {
    return state;
  };

  const subscribe = (listener) => {
    listeners.push(listener);

    return () => {
      listeners = listeners.filter((l) => l !== listener);
    };
  };

  const dispatch = (action) => {
    state = reducer(state, { type: action.type, payload: action.payload });
    listeners.forEach((listener) => listener());
    return state;
  };

  dispatch({ type: "@INIT" });

  return {
    dispatch,
    subscribe,
    getState,
  };
};
