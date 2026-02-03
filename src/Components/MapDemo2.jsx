import React from 'react'

const MapDemo2 = () => {
    let user=[
        {
            id:1,
            name:"Het",
            age:22,
            gender:"male"
        },
        {
            id:2,
            name:"Samie",
            age:23,
            gender:"Male"
        },
        {
            id:3,
            name:"khushi",
            age:24,
            gender:"Female"
        }
    ]
  return (
    <div>MapDemo2
    {user.map((user)=>{
        return <li key={user.id}>{user.name} - {user.age}- {user.gender}</li>
    })}
    </div>
  )
}

export default MapDemo2