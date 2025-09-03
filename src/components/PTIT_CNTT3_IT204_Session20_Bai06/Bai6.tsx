import React, { useEffect, useRef, useState } from "react";

export default function Bai6() {
  const [isOpen, setIsOpen] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  // Khi modal mở, tự động focus vào input
  useEffect(() => {
    if (isOpen && inputRef.current) {
      inputRef.current.focus(); // Làm ô input trong Modal tự động được chọn sẵn
    }
  }, [isOpen]);

  return (
    <div
      style={{
        background: "#f9f9f9",
        padding: "20px",
        borderRadius: "8px",
        marginLeft: "400px",
        fontFamily: "sans-serif",
        width: "500px", 
        textAlign: "center"
      }}
    >
        <h2>Ứng dụng React với Modal và Focus Input</h2>
      <button
        onClick={() => setIsOpen(true)}
        style={{
          padding: "10px 16px",
          background: "#4caf50",
          color: "#fff",
          border: "none",
          borderRadius: "6px",
        }}
      >
        Mở Modal
      </button>

      {isOpen && (
        <div
          style={{
            position: "fixed", // Cố định phần tử so với cửa sổ trình duyệt (không cuộn theo trang)
            top: 0,  // Căn sát mép trên của màn hình
            left: 0,  // Căn sát mép trái
            right: 0,   // Căn sát mép phải
            bottom: 0,  // Căn sát mép dưới
            backgroundColor: "rgba(0,0,0,0.5)", // Nền màu đen trong suốt (50%) để làm mờ nội dung phía sau Modal
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          <div
            style={{
              background: "#fff",
              padding: "20px",
              borderRadius: "8px",
              width: "300px",
              textAlign: "center",
            }}
          >
            <h3>Đăng nhập</h3>
            <input
              ref={inputRef}
              type="text"
              placeholder="Nhập tên người dùng"
              style={{
                padding: "8px",
                width: "100%",
                borderRadius: "6px",
                border: "1px solid #ccc",
                marginBottom: "12px",
              }}
            />
            <br />
            <button
              onClick={() => setIsOpen(false)}
              style={{
                padding: "8px 12px",
                background: "#e74c3c",
                color: "white",
                border: "none",
                borderRadius: "6px",
              }}
            >
              Đóng
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
