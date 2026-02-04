import React from 'react'
import { Link } from 'react-router-dom'

const NeflixMovies = () => {
  let arr=[
  {
    id:1,
    movieName:"Dhurandhar"
  },
  {
    id:2,
    movieName:"Kanatara"
  },
  {
    id:3,
    movieName:"kill"
  }]
  return (
    <div style={{textAlign:"center"}}>
        <h1>NeflixMovies</h1>
        {arr.map((movie)=>{
          return <li><Link to={`/watch/${movie.movieName}`}>{movie.movieName}</Link></li>
        })}
        </div>
  )
}

export default NeflixMovies