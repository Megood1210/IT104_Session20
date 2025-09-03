import React, { useState } from "react";

export default function Bai2() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState<{ name: string; email: string } | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault(); 
    setSubmitted({ name, email });
  };

  return (
    <div
      style={{
        borderRadius: "5px",
        background: "#f9f9f9",
        width: "350px",
        padding: "10px",
        height: "auto",
        fontFamily: "sans-serif",
        marginLeft: "500px",
      }}
    >
      <h2>Thông tin người dùng</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Nhập tên"
          value={name}
          onChange={(e) => setName(e.target.value)}
          style={{
            padding: "8px",
            marginBottom: "4px",
            width: "300px",
            borderRadius: "6px",
            border: "1px solid #ccc",
          }}
        />

        <br />
        <input
          type="text"
          placeholder="Nhập email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          style={{
            padding: "8px",
            marginBottom: "4px",
            width: "300px",
            borderRadius: "6px",
            border: "1px solid #ccc",
          }}
        />
        <br />
        <button
          type="submit"
          style={{
            background: "#4caf50",
            border: "none",
            padding: "5px",
            width: "60px",
            borderRadius: "4px",
            color: "white",
            marginBottom: "4px",
          }}
        >
          Gửi
        </button>
      </form>

      <div>
        {submitted ? (
          <div style={{
          background: "#e7f7e7",
          minHeight: "100px",
          width: "300px",
          borderRadius: "4px",
          padding: "10px",
        }}>
            <p>Họ tên: {submitted.name}</p>
            <p>Email: {submitted.email}</p>
          </div>
        ) : (
          <p></p>
        )}
      </div>
    </div>
  );
}
