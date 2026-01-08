// export const func = (store) => (next) => (action) => {
//    console.log(store); // dispatch,getState present in store Object. 
    
export const func = ({dispatch,getState}) => (next) => (action) => {
  if (typeof action === "function") {
    action(dispatch,getState)
  } else {
    next(action);
  }
};
