// let state = {
//     count:0
// }


// mutating way
// this below is code to checking what happen in actual state object after mutating and non-mutating way
// mutating means directly modified the state object

// let prevState = state



// state.count = 1;
// state.count = 1;

// console.log(state);
// console.log(prevState === state); // true bcause we are directly mutating state


// state.count = state.count + 1
// state.count = state.count + 1

// console.log(state);
// console.log(prevState === state); // true bcause we are directly mutating state

// function increment(){
//     // mutating state means directly modified the state
//     state.count = state.count + 1
// }

// increment()
// console.log(state);
// increment()
// console.log(state);

// above we mutating the state directly but redux says we should not mutate the redux directly
// redux says update "count" without mutating state's


// checking prevState and state are same or not after mutating

// console.log(prevState);
// console.log(prevState === state); // true


// without mutatating way  
// non-mutating means we are not directly modified the state object, we are creating new object by copying the old one and updating the new one



// let state = {
//     count:0,
//     Name:"Aakash",
//     age:20
// }

// let prevState = state;

// state = {...state,count:1}
// console.log(state);


// console.log(prevState);
// console.log(prevState === state); // false

// AS procodrr way :
// function increment(){
//     // mutating state means directly modified the state
//     // state.count = state.count + 1


//     // without mutating state
//     // without mutating way, we are replacing the objects 

//     // state = {count:state.count + 1}

//     // to keep previous state data without non-mutating way
//     state = {...state,count:state.count + 1}

// }

// increment()
// console.log(state);

// increment()
// console.log(state);

// // checking prevState and state are same or not after non-mutating way
// console.log(prevState);
// console.log(prevState === state); // false


// initial state of reducer

// let reduxState = {
//     Name:"Aakash",
//     age:20,
//     post:0
// }

// const reducer = (state = reduxState,action) => {
//     if(action.type === 'post/increment'){
//         return  state = {...state,post:state.post + 1}
//     } else if(action.type === 'post/decrement'){
//         return state =  {...state,post:state.post - 1}
//     }
// }


// - reducer is a pattern 
// const reducer = (state = reduxState,action) => {
//     if(action.type === 'post/increment'){
//         return {...state,post:state.post + 1}
//     } else if(action.type === 'post/decrement'){
//         return  {...state,post:state.post - 1}
//     }else if(action.type === 'post/increaseBy'){
//         return {...state,post:state.post + action.payload}
//     } else if(action.type === 'post/decreaseBy'){
//         return {...state,post:state.post - action.payload}
//     }
//     return state
// }

// using switch case

// const reducer = (state = reduxState,action) => {
//    switch(action.type){
//     case 'post/increment':
//             return {...state,post:state.post + 1}
//     case 'post/decrement':
//         return {...state,post:state.post - 1}
//     case 'post/increaseBy':
//         return {...state,post:state.post + action.payload}
//     case 'post/decreaseBy':
//         return {...state,post:state.post - action.payload}
//     default:
//         return state;
//    }
// }

// reduxState = reducer(reduxState,{type:'post/increment'})
// console.log(reduxState);


// reduxState = reducer(reduxState,{type:'post/decrement'})
// console.log(reduxState);

// reduxState = reducer(reduxState,{type:'post/increaseBy', payload:10})
// console.log(reduxState);

// reduxState = reducer(reduxState,{type:'post/decreaseBy',payload:10})
// console.log(reduxState);

// // if action.type is not defined then it will return undefined so return default state
// reduxState = reducer(reduxState,{type:'radha'})
// console.log(reduxState);



/*

### Notes:
- redux says don't mutate the state directly because it is unpredictable & react don't know when the state is changed

### Questions:
- Mutability & immutability in js ? act as senior engineer & think as first principle of thinking
- Why we should not mutate the state in redux ?
- How redux works internally ?
- deep copy & shallow copy in Js ? 
- in functional programming, why we should not mutate the data ?
- which functional programming concept is used in redux ?
- why react don't know when the state is changed if we mutate the state directly ? by explaining react rendering process & reconciliation process
- what is reducer pattern ?
- implement mutate & non-mutate state with react useState counter app ->  Vite counter App

*/


