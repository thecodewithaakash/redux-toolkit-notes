import { createStore } from 'redux'
const postCountElement = document.querySelector('.post-count')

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

// const store = createStore(reducer function, store enhancer) // structure of createStore
const store = createStore(reducer, window.__REDUX_DEVTOOLS_EXTENSION__?.())

console.log(store)

const unsubscribe = store.subscribe(() => {
  console.log(store.getState())
  postCountElement.innerText = store.getState().post // this call whenever state updates
})


// this is only for to get initial value but after state updating above is mention
postCountElement.innerText = store.getState().post 

store.dispatch({ type: INCREMENT })
store.dispatch({ type: DECREMENT })
store.dispatch({ type: INCREASE_BY, payload: 15 })
store.dispatch({ type: DECREASE_BY, payload: 5 })

// subsribe method return unsubscribe(to close the subscribe & not get update if event dispatch)
// now all the  below dispatch will send action to the reducer but state will update due to  unsubscribe()
// but updated state will visible in redux dev tool
unsubscribe() 


// setTimeout(()=>{
//   store.dispatch({type:INCREMENT})
// },3000)

postCountElement.addEventListener('click', () => {
  store.dispatch({ type: INCREMENT })
  console.log("clicked...");
})




/* 
- install redux dev tool
- redux dev tool
  - inspector 
  - Chart 
- redux devtool extension already configured in redux Toolkit.


### Questions :
- explain this code -> window.__REDUX_DEVTOOLS_EXTENSION__?.()) 


*/