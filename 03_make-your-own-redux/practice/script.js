// export const configureStore = (reducer) => {
//     let state;
//     let listeners = []

//     const getState = () => {
//         return state;
//     }

//     const subscribe = (listener) => {
//         listeners.push(listener);
//         return function(){
//             listeners = listeners.filter((registeredListerner) => registeredListerner !== listener)
//         } 

//     }

//     const dispatch = (action) => {
//          state = reducer(state,action)
//          listeners.forEach((listener) => listener())
//     }

//     return{
//         getState,
//         subscribe,
//         dispatch
//     }

// }







export const configureStore = (reducer) => {
    let state;
    let listeners = []

    const store = {
        getState() {
            return state;
        },

        subscribe(listener) {
            listeners.push(listener);
            return function () {
                listeners = listeners.filter((registeredListerner) => registeredListerner !== listener)
            }

        },

        dispatch(action) {
            state = reducer(state, action)
            listeners.forEach((listener) => listener())
        }

    }
    return store;

}