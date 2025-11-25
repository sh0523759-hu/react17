import React, { useState } from 'react'

const Mystate = () => {
    const [num,setNum] = useState(0)
    const IncNum =() =>{
        setNum(num+1)
    }
     const decNum =() =>{
        if(num > 0){
            setNum(num-1)
        }else{
            setNum(0)
        }
    }
  return (
    <div>
      <h1>{num}</h1>
      <button onClick={IncNum}>Increment</button>
      <button onClick={decNum}>deccrement</button>
    </div>
  )
}

export default Mystate
