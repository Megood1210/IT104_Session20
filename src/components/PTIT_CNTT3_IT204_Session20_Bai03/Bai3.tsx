import React, {useEffect}from 'react'

export default function Bai3() {
    useEffect(() => {
        console.log("Component đã được render lần đầu!");
        
    })
  return (
    <div>
      <h2 style={{border:"1px solid black", width: "570px", marginLeft: "400px"}}>Chào mừng bạn đến với ứng dụng của chúng tôi!</h2>
    </div>
  )
}
