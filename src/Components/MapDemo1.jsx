import React from 'react'

const MapDemo1 = () => {
    const arr=["Ferari","Bmw","Porsche","Hyundai"]
    for(let i=0;i<arr.length;i++){
        console.log(arr)
    }
  return (
    <div>
        MapDemo1 <br />
        {
            arr.map((ele)=>{
                return <h1>{ele}</h1>
            })
        }
    </div>
 
  )
}

export default MapDemo1