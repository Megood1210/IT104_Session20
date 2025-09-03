import React, { useReducer } from "react";

type State = {
  count: number;
};

// Định nghĩa các loại action
type Action = { type: "increment" } | { type: "decrement" };

// Hàm reducer có khai báo type
function reducer(state: State, action: Action): State {
  switch (action.type) {
    case "increment":
      return { count: state.count + 1 };
    case "decrement":
      return { count: state.count - 1 };
    default:
      return state;
  }
}

export default function Bai7() {
  const [state, dispatch] = useReducer(reducer, { count: 0 });

  return (
    <div
      style={{
        textAlign: "center",
        padding: "20px",
        fontFamily: "sans-serif",
      }}
    >
      <h2 style={{ fontSize: "20px" }}>Số đếm: {state.count}</h2>

      <button
        onClick={() => dispatch({ type: "increment" })}
        style={{
          margin: "5px",
          padding: "10px 20px",
          border: "1px solid #767676",
          borderRadius: "5px",
          fontWeight: "500"
        }}
      >
        Tăng
      </button>

      <button
        onClick={() => dispatch({ type: "decrement" })}
        style={{
          margin: "5px",
          padding: "10px 20px",
          border: "1px solid #767676",
          borderRadius: "5px",
          fontWeight: "500"
        }}
      >
        Giảm
      </button>
    </div>
  );
}
