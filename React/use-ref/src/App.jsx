import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { useEffect } from 'react'
import { useRef } from 'react'

function App() {
  // const [count, setCount] = useState(0)
  // let val = useRef(0);

  // let btnRef = useRef(0);

  // function handleClick () {
  //   val.current = val.current + 1
  //   console.log('Value:',val);   
  //   setCount(count + 1)
  // }

  // function changeColor () {
  //   btnRef.current.style.backgroundColor = 'red'
  // }

  // useEffect(()=>{
  //   console.log('mein phir se render hua');
    
  // })

  const [time, setTime] = useState(0);
  let timeRef = useRef(null)
  function startTimer() {
    timeRef.current = setInterval(()=>{
      setTime((prevTime) => prevTime+ 1)
    },1000)
  }

  function stopTimer () {
    clearInterval(timeRef.current)
    timeRef.current = null
  }

  function resetTimer() {
   stopTimer()
   setTime(0)
  }
  return (
    <div>
      <h1>Stopwatch: {time} seconds</h1>
      <button onClick={startTimer}>
        Start
      </button>
      <br />
      <br />
      <button onClick={stopTimer}>
        Stop
      </button>
      <br /> <br />
      <button onClick={resetTimer}>
        Reset
      </button>
    </div>
    // <div>
    //   <h1>Increment: {count}</h1>
    //   <div>
    //     <button onClick={changeColor}>Change Color</button>
    //   </div>
    //   <br />
    //   <button ref={btnRef} onClick={handleClick}>Click Me</button>
    // </div>
  )
}

export default App
