import React from 'react'
import { useParams } from 'react-router-dom'

const Team = () => {
    const teamName = useParams().name
  return (
    <div style={{
        textAlign:"center",
        margin:"10px"
    }}>
        <h1>Playing:{teamName}</h1>
    </div>
  )
}

export default Team 