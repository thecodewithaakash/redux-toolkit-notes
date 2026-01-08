// let reduxState = {
//   post: 0,
//   author: "Aakash saha",
//   age: 20,
// };

// function reducer(state, action) {
//   if (action.type === "post/increment") {
//     return { ...state, post: state.post + 1 };
//   } else if (action.type === "post/decrement") {
//     return { ...state, post: state.post - 1 };
//   } else if (action.type === "post/incrementBy") {
//     // console.log(action);
//     return { ...state, post: state.post + action.payload }
//   } else if (action.type === "post/decrementBy") {
//     return { ...state, post: state.post - action.payload };
//   }
//   return state;
// }

// // BTS : what redux will do 

// console.log(reduxState);

// reduxState = reducer(reduxState, { type: "post/increment" });
// console.log(reduxState);

// reduxState = reducer(reduxState, { type: "post/increment" });
// console.log(reduxState);

// reduxState = reducer(reduxState, { type: "post/decrement" });
// console.log(reduxState);

// reduxState = reducer(reduxState, { type: "post/incrementBy", payload: 15 });
// console.log(reduxState);

// reduxState = reducer(reduxState, { type: "post/decrementBy", payload: 10 });
// console.log(reduxState);


// optimize code


// let initialState = {
//   post: 0,
//   name: "Anurag Singh",
//   age: 26,
// };

// const INCREMENT = "post/increment";
// const DECREMENT = "post/decrement";
// const INCREASE_BY = "post/increaseBy";
// const DECREASE_BY = "post/decreaseBy";

// reducer is just like a stateUpdater
// reducer says don't mutate the state directly, instead return a new state object but not like this
// state.post = state.post + 1 but better way is

// state = { ...state, post: state.post + 1 } 
// return { ...state, post: state.post + 1 }

// function reducer(state = initialState, action) {
  // action is also an object like state
  // action = { type: 'post/increment' }
  // action = { type: 'post/decrement' }
  // action = { type: 'post/increaseBy', payload: 15 }
  // action = { type: 'post/decreaseBy', payload: 5 }

//   switch (action.type) {
//     // here below we are not mutating state directly we are return new Object that is non-mutating way.
//     case INCREMENT:
//       return { ...state, post: state.post + 1 };
//     case DECREMENT:
//       return { ...state, post: state.post - 1 };
//     case INCREASE_BY:
//       return { ...state, post: state.post + action.payload };
//     case DECREASE_BY:
//       return { ...state, post: state.post - action.payload };
//     default:
//       return state;
//   }
// }

// what redux will do
// - redux call reducer & pass the state
// reducer(state) // internally here reducer return state itself like BELOW even check above reducer function as well
// initialState = reducer(initialState,{});
// initialState = reducer(initialState, { type: INCREMENT });
// initialState = reducer(initialState, { type: 'khana lao' }); // return undefined so in this case return default state.
// console.log(initialState);

// action is also a object
// let action = {
//   type: INCREMENT
// }

// initialState = reducer(initialState,action)
// console.log(initialState);


// initialState = reducer(initialState,{type:INCREMENT})
// console.log(initialState);

// initialState = reducer(initialState,{type:INCREMENT})
// console.log(initialState);

// initialState = reducer(initialState,{type:DECREMENT})
// console.log(initialState);


/* 
### Notes:
- In bank, cashier is like reducer, we perform some actions on your behalf like deposit, withdrawl etc.
- when we call undefined action.type then it will return undefined state, so to avoid that we set default state in reducer function parameter.
- reducer is just like a stateUpdater
- reducer perform only defined actions if not then return default state otherwise it returns undefined.
- why it is called reducer ? because it reduce multiple actions into single state.


### Questions
- i think in frontend engineering most of things are related to state management ? 
- 

*/