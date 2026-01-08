import { createStore } from 'redux'


const initialState = {
  post: 0,
  name: 'Anurag Singh',
  age: 26,
}

const INCREMENT = 'post/increment'
const DECREMENT = 'post/decrement'
const INCREASE_BY = 'post/increaseBy'
const DECREASE_BY = 'post/decreaseBy'

function reducer(state = initialState, action) {
  switch (action.type) {
    case INCREMENT:
      return { ...state, post: state.post + 1 }
    case DECREMENT:
      return { ...state, post: state.post - 1 }
    case INCREASE_BY:
      return { ...state, post: state.post + action.payload }
    case DECREASE_BY:
      return { ...state, post: state.post - action.payload }
    default:
      return state
  }
}


// const myStore = createStore(reducer)

// console.log(myStore.getState());

// console.log(myStore.dispatch);



export function myReduxStore(reducer){
    let listener = [];
    let state = initialState;

    const getState = () => {
       return state;
    } 

    const subscribe = () => {
        return listener.filter((item)=> {item !== listener});
    }

    const dispatch = (action) => {
       state = reducer(state,action)
      //  listener = listener.push()
    }

    return {
        getState,
        dispatch,
        subscribe
    }
}

const store = myReduxStore(reducer);
console.log(store);


store.dispatch({type:INCREMENT})
store.dispatch({type:DECREMENT})
store.dispatch({type:INCREASE_BY,payload:10})
store.dispatch({type:DECREASE_BY,payload:5})
console.log(store.getState());



// const arr = [1,2,3];
// const res = arr.splice(1)
// console.log(res);
