import React, { useReducer } from "react";

type State = {
  name: string;
  email: string;
};

// Định nghĩa kiểu actionSS
type Action =
  | { type: "SET_NAME"; payload: string }
  | { type: "SET_EMAIL"; payload: string };

// Hàm reducer
function reducer(state: State, action: Action): State {
  switch (action.type) {
    case "SET_NAME":
      return { ...state, name: action.payload };
    case "SET_EMAIL":
      return { ...state, email: action.payload };
    default:
      return state;
  }
}

const initialState: State = {
  name: "",
  email: "",
};

export default function UserForm() {
  const [state, dispatch] = useReducer(reducer, initialState);

  return (
    <div
      style={{
        width: "500px",
        margin: "40px auto",
        padding: "20px",
        borderRadius: "10px",
        background: "white",
        border:"1px solid white",
        boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
        fontFamily: "sans-serif",
      }}
    >
      <h2 style={{ textAlign: "center", marginBottom: "20px" }}>
        User Information Form
      </h2>

      <form>
        <div style={{ marginBottom: "15px" }}>
          <label style={{ display: "block", marginBottom: "5px" }}>Tên:</label>
          <input
            type="text"
            value={state.name}
            onChange={(e) =>
              dispatch({ type: "SET_NAME", payload: e.target.value })
            }
            style={{
              width: "96%",
              padding: "8px",
              borderRadius: "5px",
              border: "1px solid #ccc",
            }}
          />
        </div>

        <div style={{ marginBottom: "15px" }}>
          <label style={{ display: "block", marginBottom: "5px" }}>
            Email:
          </label>
          <input
            type="email"
            value={state.email}
            onChange={(e) =>
              dispatch({ type: "SET_EMAIL", payload: e.target.value })
            }
            style={{
              width: "96%",
              padding: "8px",
              borderRadius: "5px",
              border: "1px solid #ccc",
            }}
          />
        </div>
      </form>

      <div
        style={{
          marginTop: "20px",
          padding: "15px",
          background: "#f9f9f9",
          borderLeft: "4px solid #007bff", // Cho màu xem bên trái
          borderRadius: "5px",
        }}
      >
        <h3 style={{ margin: "0 0 10px 0" }}>Thông tin người dùng:</h3>
        <p>
          <span style={{color: "#007bff"}}>Tên:</span> {" "} {state.name || "(Chưa nhập)"} {/* Chưa nhập không xuống dòng */}
        </p>
        <p>
          <span style={{color: "#007bff"}}>Email:</span>{" "} {state.email || "(Chưa nhập)"}
        </p>
      </div>
    </div>
  );
}
