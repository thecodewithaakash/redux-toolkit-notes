import { createStore } from 'redux'

/* 
- Redux says don't mutate state directly...
- here we understand why redux says don't mutate state directly.
*/

// 1. Mutating way : it means modifying/Updating state Directly

// let state = {
//     name:"Aakash Saha",
//     age:20,
//     post:0
// }

// let prevState = state;

// state.post = state.post + 1;
// state.post = state.post + 1;

// console.log(state);
// console.log(state === prevState);

// 2. Non - mutating Way
// - it means updating state by replacing old one state with new One State

// let state = {
//     name:"Aakash Saha",
//     age:20,
//     post:0
// }

// let prevState = state;

// state = {...state,post:state.post + 1};

// console.log(state);
// console.log(prevState === state);
// console.log(prevState);

// Reducer
// - Reducer is a pattern

// action Type
const ADD_POST = "post/increment";
const REMOVE_POST = "post/decrement";
const INCREASEBY = "post/increaseBy";
const DECREASEBY = "post/decreaseBy";

// initial State
let reduxState = {
  name: "Aakash Saha",
  age: 20,
  post: 0,
};

let prevState = reduxState

// function reducer(state = reduxState, action) {
//   if (action.type === ADD_POST) {
//     return { ...state, post: state.post + 1 };
//   } else if (action.type === REMOVE_POST) {
//     return { ...state, post: state.post - 1 };
//   } else if (action.type === INCREASEBY) {
//     return { ...state, post: state.post + action.payload };
//   } else if (action.type === DECREASEBY) {
//     return { ...state, post: state.post - action.payload };
//   }
//   return state;
// }

//using switch case
function reducer(state = reduxState,action){
  switch(action.type){
    case ADD_POST:
      return {...state,post:state.post + 1}
    case REMOVE_POST:
      return {...state,post:state.post - 1}
    case INCREASEBY:
      return {...state,post: state.post + action.payload}
    case DECREASEBY:
      return {...state,post: state.post - action.payload}
    default:
      return state;
  }
}

// reduxState = reducer(reduxState,{type:ADD_POST});
// console.log(reduxState);

// reduxState = reducer(reduxState,{type:REMOVE_POST})
// console.log(reduxState)

// reduxState = reducer(reduxState,{type:INCREASEBY,payload:10})
// console.log(reduxState);

// reduxState = reducer(reduxState,{type:DECREASEBY,payload:5})
// console.log(reduxState);

// reduxState = reducer(reduxState,{type:'khana lao',payload:5})
// console.log(reduxState);


// // see below here,it does not change original reduxState.
// console.log(prevState);


const store = createStore(reducer,window.__REDUX_DEVTOOLS_EXTENSION__?.())


// console.log(store);

const unsubscribe = store.subscribe(()=>{
 console.log(store.getState());
})

store.dispatch({type:ADD_POST})

store.dispatch({type:REMOVE_POST})

store.dispatch({type:INCREASEBY,payload:10})

// unsubscribe()

store.dispatch({type:DECREASEBY,payload:5})

// console.log(store.getState());



