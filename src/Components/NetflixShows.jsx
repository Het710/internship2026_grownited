import React from 'react'
import { Link } from 'react-router-dom'

const NetflixShows = () => {
  return (
    <div style={{textAlign:"center"}}>
      <h1>NetflixShows</h1>
      <ul>
        <li><Link to='/watch/Squid Game'>Squid Game</Link></li>
        <li><Link to='/watch/Stranger Things'>Stranger Things</Link></li>
        <li><Link to='/watch/Sacred games'>Sacred games</Link></li>
      </ul>
      </div>
  )
}

export default NetflixShows