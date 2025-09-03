import React, { useEffect, useState } from "react";

export default function Bai4() {
   const [name, setName] = useState("");

  useEffect(() => {
    if (name.trim()) { // Xóa khoảng trắng và xuống dòng
      document.title = `Chào, ${name}!`; // Thay đổi tiêu đề web
    } else {
      document.title = "Trang web của bạn";
    }
  }, [name]);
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
          width: "600px",
        }}
      >
        <h3 style={{marginRight: "100px"}}>Chào mừng bạn đến với ứng dụng của chúng tôi!</h3>
        <input
         type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Nhập tên của bạn"
          style={{
            padding: "10px",
            borderRadius: "6px",
            border: "1px solid #ccc",
            width: "90%",
            marginBottom: "10px",
          }}
        />
       <p style={{color: "#a6a4a8"}}> Tiêu đề của trang sẽ thay đổi khi bạn nhập tên ào trường tên</p>
      </div>
    </div>
  );
}
