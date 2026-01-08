
When you work with Redux Toolkit, reducers must stay pure — meaning:
They only calculate new state from (state, action)
No side effects (no API calls, no logs, no async work)

So the question is:
Where do we handle side effects like logging, API calls, analytics, etc.?

The answer: **Middleware.**

---------------------------------------

1. Store Configuration (Your Setup)

You created a Redux store with multiple slices:

    export const store = configureStore({
      reducer: {
        products: productsReducer,
        cartItems: cartReducer,
        wishList: wishListReducer,
      },
      middleware: [logger],
    });

Here’s what’s happening:

• Each slice manages its own part of state.
• `middleware: [logger]` means: every dispatched action passes through `logger` before reaching the reducer.

So the flow is now:

UI → dispatch(action)
→ middleware runs
→ reducer updates state
→ UI re-renders

---------------------------------------

2. Currying in JavaScript (Why Redux Uses It)

You mentioned currying. Redux middleware is based on this pattern:

Normal function:

    function logger(a, b, c) {}

Curried version:

    function logger(a) {
      return function(b) {
        return function(c) {
          console.log(a, b, c)
        }
      }
    }

Calling it:

    logger(a)(b)(c)

Redux turns:
• `a` = store
• `b` = next
• `c` = action

That’s why middleware looks like this:

    const logger = (store) => (next) => (action) => {
      console.log("store:", store);
      console.log("next:", next);
      console.log("action:", action);

      next(action);
    };

Each level gets access to different powers:
• store → full redux store
• next → next middleware or reducer
• action → the dispatched action

---------------------------------------

3. Why `next(action)` is CRITICAL

This is the most important part:

    next(action)

This line forwards the action to:
→ the next middleware
→ then the reducer

If you remove `next(action)`:

• Action STOPS at the middleware
• Reducer never runs
• State never updates
• Redux DevTools won’t show change
• UI won’t re-render (like your navbar cart example)

Middleware can:
✓ Modify action
✓ Block action
✓ Delay action
✓ Log action
✓ Call APIs
But ONLY if you forward it using `next(action)`.

---------------------------------------

4. Why API calls are NOT allowed in reducers

Reducers must be **pure functions**, meaning:

✓ Same input → same output
✗ No API calls
✗ No console log
✗ No timers
✗ No random values

API calls are:
• asynchronous
• unpredictable
• have side effects

That’s why Redux uses middleware like:
• redux-thunk
• redux-saga
• custom middleware (like your logger)

In short:

Reducers = calculation
Middleware = side effects

---------------------------------------

5. Mental Model (Interview-Ready)

When an action is dispatched:

1. Middleware receives it first
2. It can:
   - Stop it
   - Modify it
   - Log it
   - Call API
   - Delay it
3. If `next(action)` is called → reducer updates state
4. Store updates
5. UI re-renders

Final one-line summary:

Middleware is a controlled “tunnel” between dispatch and reducer that handles side effects while keeping reducers pure.

---------------------------------------
