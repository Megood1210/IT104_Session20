import React, { useState } from "react";

export default function Bai1() {
  const [text, setText] = useState("");

  return (
    <div
      style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        background: "white",
        fontFamily: "sans-serif",
      }}
    >
      <div
        style={{
          padding: "20px",
          borderRadius: "10px",
          background: "#f9f9f9",
          textAlign: "center",
          width: "400px",
        }}
      >
        <h3 style={{marginRight: "100px"}}>Kiểm tra độ dài chuỗi nhập vào</h3>
        <input
          type="text"
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Nhập vào đây"
          style={{
            padding: "10px",
            borderRadius: "6px",
            border: "1px solid #ccc",
            width: "90%",
            marginBottom: "10px",
          }}
        />
        {text.length > 5 && (
          <p style={{ 
            color: "red", 
            border: "1px solid red", 
            padding: "10px", 
            borderRadius: "2px", 
            background: "#ffe6e6" 
            }}>
             Chuỗi nhập vào dài hơn 5 ký tự!
          </p>
        )}
      </div>
    </div>
  );
}
