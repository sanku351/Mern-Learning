import React, { useReducer } from "react";

import "./App.css";

// Define the reducer function
const reducer = (state, action) => {
  switch (action.type) {
    case "INCREMENT_COUNT":
      return { count: state.count + 1, text: state.text };
    case "TOGGLE_TEXT":
      return { count: state.count, text: !state.text };
    default:
      return state;
  }
};

function App() {
  // Initialize state using useReducer
  const [state, dispatch] = useReducer(reducer, { count: 0, text: false });

  return (
    <div>
      <h3>{state.count}</h3>
      <br />
      <button
        onClick={() => {
          dispatch({ type: "INCREMENT_COUNT" });
          dispatch({ type: "TOGGLE_TEXT" });
        }}
      >
        Increment
      </button>
      <br />
      <h3>Hi {state.text ? " Ram" : " Sham"}</h3>
    </div>
  );
}

export default App;
