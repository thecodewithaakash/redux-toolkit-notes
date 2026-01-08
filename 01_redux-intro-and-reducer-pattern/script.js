import { createStore } from 'redux'

// this throw error "Uncaught Error: Expected the root reducer to be a function. Instead, received: 'undefined'"
// console.dir(createStore()); //check below at the end for the solution


const initialState = {
  post: 0,
  name: "Anurag Singh",
  age: 26,
};

// constant variables/conventions
const INCREMENT = "post/increment";
const DECREMENT = "post/decrement";
const INCREASE_BY = "post/increaseBy";
const DECREASE_BY = "post/decreaseBy";



// reducer is a function which contain state & all the actions to be performed like increment/decrement
function reducer(state = initialState, action) { // in reducer,we need to pass initialState by default, otherwise store.getState() will be undefined
  // even we can pass blank object/array as a initial state -> state = {}
  switch (action.type) {
    // here below we are not mutating state directly we are return new Object that is non-mutating way.
    case INCREMENT:
      return { ...state, post: state.post + 1 };
    case DECREMENT:
      return { ...state, post: state.post - 1 };
    case INCREASE_BY:
      return { ...state, post: state.post + action.payload };
    case DECREASE_BY:
      return { ...state, post: state.post - action.payload };
    default:
      return state;
  }
 
}


const store = createStore(reducer, window.__REDUX_DEVTOOLS_EXTENSION__?.())

// after store configuration, we can't call reducer function directly, instead
//  we can call store.getState() to get current state of redux application

console.log(store)

// if reducer state = initialState is not defined then store.getState will be undefined
// console.log(store.getState()); 

store.subscribe(() => {
  console.log('whenever dispatch called or state update that time subscribe will be called');

  console.log(store.getState()) // it give current state of  redux application
      // ### store.getState()
      // - Reads the state tree managed by the store.
      // - @returns — The current state tree of your application.
  
})

// this below code throw error "Uncaught Error: Actions may not have an undefined "type" property.
//  You may have misspelled(galat) an action type string constant."

// store.dispatch({})

// store.dispatch({type:""}) // it's return's defualt state

// dispatch used to take action & dispatch to the reducer, dispatch(bhejna,send)
//  reducer want actions to perform operations on state but  -> in dispatch we pass actions + payload(op)
// understand carefully dispatch is not updating state internally it is updated by reducer because perform actions
store.dispatch({ type: INCREMENT })
// console.log(store.getState()); // not needed after store.subscribe()
store.dispatch({ type: DECREMENT })
// console.log(store.getState());
store.dispatch({ type: INCREASE_BY, payload: 15 })
store.dispatch({ type: DECREASE_BY, payload: 5 })

// // here post: NaN(Not a number) because default value of payload is 0 here we don't pass payload so it is undefined then (0 + undefined = NaN)
store.dispatch({ type: INCREASE_BY }) 

// even though below payload(post:NaN) is also NaN
// store.dispatch({ type: INCREASE_BY, payload: 15 })
// store.dispatch({ type: DECREASE_BY, payload: 5 })






/* 

- clipboard key : win + v

- state management is in-memory data structure (object/array) which hold application data

- what is reducer exactly ? 
- what is the use createStore  or configureStore? 

- what is the use of subscribe ? 
  - Adds a change listener. It will be called any time an action is dispatched, and some part of the state tree may potentially have changed.
  - You may then call getState() to read the current state tree inside the callback.

  - You may call dispatch() from a change listener, with the following caveats:
    -The subscriptions are snapshotted just before every dispatch() call. If you subscribe or unsubscribe while the listeners are being invoked,
      this will not have any effect on the dispatch() that is currently in progress. 
    - However, the next dispatch() call, whether nested or not, will use a more recent snapshot of the subscription list.
    - The listener should not expect to see all states changes, as the state might have been updated multiple times during a nested dispatch() 
    before the listener is called. It is, however, guaranteed that all subscribers registered before the dispatch() 
    started will be called with the latest state by the time it exits.


- what is module exactly ? deep dive with node_modules,import/export
- why we need to add type="module" in html script when import createStore from redux ?
- what is deprecated method/module means ? in short summary 

- what is dispatch exactly ? 
  - Dispatches an action. It is the only way to trigger a state change.
  - The reducer function, used to create the store, will be called with the current state tree and the given action. 
  - Its return value will be considered the next state of the tree, and the change listeners will be notified.

- method vs function ? 
- arguments v parameters ? 
- write your own fetch api ? 
- write your own redux from stratch ? 
- in redux, how state updated by reducer or dispatch internally  because reducer is perform actions but we pass action's in dispatch ? 
- callback functions in js & react ? 
- how redux works internally ? deep dive with createStore,getState,subscribe,dispatch etc.. ? 
- how redux calling reducer behind the scene when we pass action's in dispatch ? 
- why we can't access reducer directly in redux ? think as a FTP 
*/


