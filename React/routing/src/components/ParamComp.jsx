import React from 'react'
import { useParams } from 'react-router-dom'

const ParamComp = () => {
    const {id} = useParams(0)
  return (
    <div>
        Params:{id}
    </div>
  )
}

export default ParamComp