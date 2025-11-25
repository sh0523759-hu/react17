import React, { useEffect,useState } from 'react'

const Myeffect = () => {
    const [num,setNum] = useState(0)
    const [count,setCount] = useState(0)
    useEffect(()=>{
        alert("button clicked")
    },[num])
    console.log("outside the useeffect")
  return (
    <div>
      <h1>{num}</h1>
      <button onClick={()=>setNum(num+1)}>increment</button>
      <h1>{count}</h1>
      <button onClick={()=>setCount(count+1)}>increment</button>
    </div>
  )
}

export default Myeffect
