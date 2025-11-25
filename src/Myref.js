import React, { useRef } from 'react'

const Myref = () => {
    const nameRef = useRef()
    const emailRef = useRef()
    const passRef = useRef()
    const handleClick = () =>{
        console.log(nameRef.current.value)
        console.log(emailRef.current.value)
        console.log(passRef.current.value)
    }
  return (
    <div>
      <input type='text' ref={nameRef}></input>
      <input type='email' ref={emailRef}></input>
      <input type='password' ref={passRef}></input>
      <button onClick={handleClick}>submit</button>
    </div>
  )
}

export default Myref
