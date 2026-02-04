import React from 'react'
import { useParams } from 'react-router-dom'

const Watch = () => {
    const params = useParams().name
  return (
    <div style={{
        textAlign:"center"
    }}>
        <h1>Watching...{params}</h1>
    </div>
  )
}

export default Watch