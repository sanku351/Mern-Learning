import { use, useEffect, useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Logger from './components/Logger'
import Timer from './components/Timer'
import DataFetcher from './components/DataFetcher'
import ResizeComponent from './components/ResizeComponent'
import MultiEffectComponent from './components/MultiEffectComponent'

function App() {
  // const [count, setCount] = useState(0);
  // const [total, setTotal] = useState(1);
  //first -> side effect function
  //second -> clean-up function
  //third -> comma seperated dep list

  //var1: runs on every render
  // useEffect(()=>{
  //   alert("it will render") 
  // })

  //  function handleClick () {
  //    setCount(count+1)
  //  }

  //var2: that runs on first render
  // useEffect(()=>{
  //   alert("I will run on first render")
  // },[])

  // var3:
  // useEffect(()=>{
  //   alert("I will run till count update")
  // },[count])

  //var4: multiple dependency
  // useEffect(() => {
  //   alert("I will run everytime when count/total updated")
  // }, [count, total])
  
  //   function handleTotal () {
  //    setTotal(total+1)
  //  }

  //var5: clean>up function
  // useEffect(()=>{
  //   alert("count is mounted")
  //   return () => {
  //     alert("count is unmounted")
  //   }
  // },[count])

  return (
    <div>
      {/* <Logger /> */}
      {/* <Timer /> */}
      {/* <DataFetcher /> */}
      {/* <ResizeComponent /> */}
      <MultiEffectComponent />
      {/* <button onClick={handleClick}>
        Click Me
      </button>
      <br />
      <h1>Update Count: {count}</h1>
      <button onClick={handleTotal}>
        Click Me
      </button>
      <br />
      <h1>Update Total: {total}</h1>*/}
    </div>
  )
}

export default App
