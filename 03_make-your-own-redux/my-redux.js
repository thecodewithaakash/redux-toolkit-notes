export function myCreateStore(reducer) {
  let state
  const listeners = []
  const store = {
    getState() {
      return state
    },
    dispatch(action) {
      state = reducer(state, action)
      listeners.forEach((listener) => {
        listener() // here we are calling because listener is function that we are in subscribe(()=>{})
      })
    }, 
    subscribe(listener) {
      listeners.push(listener)
      return function () {
        const listenerIndex = listeners.findIndex((registeredListeners) => registeredListeners === listener) // findIndex just like filter
        listeners.splice(listenerIndex, 1) // splice(index,no.of elements)
        // splice modified actual array.
      }
    },
  }

  store.dispatch({ type: '@@INIT' })

  return store
}
