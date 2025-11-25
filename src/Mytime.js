import React, { useState } from 'react'

const Mytime = () => { 
    let mytime = new Date().toLocaleTimeString()
    const[time,setTime] = useState(mytime)

    const updateTime = () =>{
        mytime = new Date().toLocaleTimeString()
        setTime(mytime)
    }
    setInterval(updateTime,1000)
    return (
    <div>
      <h1>{time}</h1>
      <button onClick={updateTime}>UPDATE TIME</button>
    </div>
  )
}

export default Mytime
