import React, { useEffect, useState } from 'react'

const ResizeComponent = () => {
    const[win, setWin] = useState(window.innerWidth);

    useEffect(()=>{
        const handleResize = setWin(window.innerWidth)

        window.addEventListener('resize', handleResize)

        return () => {
            window.removeEventListener('resize', handleResize)
        }
    },[])
  return (
    <div>Window width: {win} px</div>
  )
}

export default ResizeComponent