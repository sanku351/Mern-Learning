import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { useMemo } from 'react'

function App() {
  const [count, setCount] = useState(0)
  const [input, setInput] = useState(0)

  function expensiveTask (num) {
    console.log("Inside Expensive Task");
    for(let i = 0; i<=1000000000; i++) {}
    return num *2
  }
  let doubleValue = useMemo(() => expensiveTask(input), [input])
  return (
    <div>
      <h1>Increment: {count}</h1>
      <button onClick={() => setCount(count+1)}>Click Me</button>
      <br />
      <input type='number' placeholder='Enter Number' value={input} onChange={(e)=>setInput(e.target.value)}/>
      <div>
        Double: {doubleValue}
      </div>
    </div>
  )
}

export default App
