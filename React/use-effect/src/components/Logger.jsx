import React, { useEffect, useState } from 'react'

const Logger = () => {
    const [count, setCount] = useState(0);

    useEffect(()=>{
        console.log("Count:",count);
        
    })
  return (
    <div>
        <button onClick={() => setCount(count+1)}>Click Me</button>
        <h1>Count: {count}</h1>
    </div>
  )
}

export default Logger