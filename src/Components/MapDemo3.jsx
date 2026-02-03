import React from 'react'

const MapDemo3 = () => {
    let students=[
        {
            id:1,
            name:"Amit",
            marks:76,
            city:"baroda",
            gender:"male"
        },
        {
            id:2,
            name:"Samit",
            marks:77,
            city:"surat",
            gender:"male"
        },
        {
            id:3,
              name:"Samira",
            marks:88,
            city:"navsari",
            gender:"female"

        },
    ]
  return (
    <div style={{display:"flex",justifyContent:"center",alignItems:"center",margin:"13px",borderRadius:"5px"}}>
    <table className='table table-dark border-2 rounded'>
        <thead>
            <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Gender</th>
            <th>Marks</th>
            <th>City</th>
            </tr>
        </thead>
        <tbody>
            {
                students.map((student)=>{
                    return <tr id={student.id}>
                        <td>{student.id}</td>
                        <td>{student.name}</td>
                        <td style={{color:student.gender === "male" ? "yellow":""}}>{student.gender}</td>
                        <td style={{color:student.marks>80?"red":""}}>{student.marks}</td>
                        <td style={{backgroundColor:student.city === "surat" && "red"}}>{student.city}</td>
                    </tr>
                })
            }
        </tbody>
    </table>
    </div>
  )
}

export default MapDemo3