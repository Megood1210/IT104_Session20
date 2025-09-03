import React, { useEffect, useState } from "react";

export default function Bai5() {
  const [count, setCount] = useState(0);

  useEffect(() => {
    // Tạo interval mỗi giây tăng count
    const timer = setInterval(() => {
      setCount((prev) => prev + 1); // Cập nhật state dựa trên giá trị trước đó.
    }, 1000);

    return () => {
      clearInterval(timer);
    };
  }, []);

  return (
    <div
      style={{
        background: "#f9f9f9",
        padding: "20px",
        borderRadius: "8px",
        marginLeft: "500px",
        fontFamily: "sans-serif",
        width: "200px",
      }}
    >
      <h3>Bộ đếm thời gian:</h3>
      <p style={{ fontSize: "24px", }}>{count} giây</p>
    </div>
  );
}
