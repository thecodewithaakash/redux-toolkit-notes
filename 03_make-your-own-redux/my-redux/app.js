import { createStore } from "./redux"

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
const store = createStore(reducer)

console.log(store)

const unsubscribe = store.subscribe(() => {
  console.log('State changed:', store.getState());
   postCountElement.innerText = store.getState().post
});

postCountElement.innerText = store.getState().post


// unsubscribe()


store.dispatch({ type: INCREMENT })
// console.log(store.getState());

store.dispatch({ type: DECREMENT })
// console.log(store.getState());

store.dispatch({ type: INCREASE_BY, payload: 15 })
// console.log(store.getState());

store.dispatch({ type: DECREASE_BY, payload: 5 })
// console.log(store.getState());


postCountElement.addEventListener('click', () => {
  store.dispatch({ type: INCREMENT })
})




