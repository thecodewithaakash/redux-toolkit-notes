import { configureStore } from "./script"

let reduxState = {
    Name:"Aakash",
    age:20,
    post:0
}

// reducer means who perform operations with state like increment/decrement/add/remove
function reducer(state = reduxState,action){
    switch(action.type){
        case "increment":
            // state =  {...state,post: state.post + 1}
            return {...state,post: state.post + 1}
        case 'decrement':
            return {...state,post:state.post - 1}
        case 'increaseBy':
            return {...state,post:state.post + action.payload}
        case 'decreaseBy':
            return {...state,post:state.post - action.payload}
        default:
            return state
    }
}


const store = configureStore(reducer);
console.log(store);

const unsubscribe = store.subscribe(()=>{
    console.log(store.getState());
    
})


store.dispatch({type:'increment'})
store.dispatch({type:'decrement'})
unsubscribe()
store.dispatch({type:'increaseBy', payload:15})
store.dispatch({type:'decreaseBy',payload:10})


/* 

### Questions:

Q. what is d/f b/w both code ? 
    - state =  {...state,post: state.post + 1}
    - return {...state,post: state.post + 1}

*/