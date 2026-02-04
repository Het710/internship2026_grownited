import React from 'react'
import {Link} from 'react-router-dom'

const TeamDetails = () => {
    const teams=[
  {
    "id": 1,
    "name": "Chennai Super Kings"
  },
  {
    "id": 2,
    "name": "Mumbai Indians"
  },
  {
    "id": 3,
    "name": "Royal Challengers Bengaluru"
  },
  {
    "id": 4,
    "name": "Kolkata Knight Riders"
  },
  {
    "id": 5,
    "name": "Delhi Capitals"
  },
  {
    "id": 6,
    "name": "Rajasthan Royals"
  },
  {
    "id": 7,
    "name": "Sunrisers Hyderabad"
  },
  {
    "id": 8,
    "name": "Punjab Kings"
  },
  {
    "id": 9,
    "name": "Gujarat Titans"
  },
  {
    "id": 10,
    "name": "Lucknow Super Giants"
  }
]
  return (
    <div style={{
      textAlign:"center"
    }}>
        <h1>TeamDetails</h1>
        {teams.map((team)=>{
            return <li><Link to={`/team/${team.name}`}>{team.name}</Link></li>
        })}
    </div>
  )
}

export default TeamDetails