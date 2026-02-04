import HeaderComponent from './Components/HeaderComponent'
import FooterComponent from './Components/FooterComponent'
import ContentComponent from './Components/ContentComponent.jsx'
import MapDemo1 from './Components/MapDemo1.jsx'
import MapDemo2 from './Components/MapDemo2.jsx'
import MapDemo3 from './Components/MapDemo3.jsx'
import MapDemo4 from './Components/MapDemo4.jsx'
import MapDemo5 from './Components/MapDemo5.jsx'
import MapDemo6 from './Components/MapDemo6.jsx'
import MapDemo7 from './Components/MapDemo7.jsx'
import MapDemo8 from './Components/MapDemo8.jsx'
import MapDemo9 from './Components/MapDemo9.jsx'
import MapDemo10 from './Components/MapDemo10.jsx'

import {Routes,Route} from 'react-router-dom'
import NeflixHome from './Components/NeflixHome.jsx'
import NeflixMovies from './Components/NeflixMovies.jsx'
import NetflixShows from './Components/NetflixShows.jsx'
import Navbar from './Components/Navbar.jsx'
import NetflixSports from './Components/NetflixSports.jsx'
import NetflixKids from './Components/NetflixKids.jsx'
import NetflixSerial from './Components/NetflixSerial.jsx'
import ErrorComponent from './Components/ErrorComponent.jsx'
import Watch from './Components/Watch.jsx'
import TeamDetails from './Components/TeamDetails.jsx'
import Team from './Components/Team.jsx'

function App() {
  return (
    <div>
      <Navbar />
   <Routes>
    <Route path="/netflixHome" element={<NeflixHome/>}/>
    <Route path='/netflixMovies' element={<NeflixMovies />} />
    <Route path='/netflixShows' element={<NetflixShows />} />
    <Route path='/netflixSports' element={<NetflixSports/>} />
    <Route path='/netflixKids' element={<NetflixKids/>} />
    <Route path='/netflixSerial' element={<NetflixSerial/>}/>
    <Route path='/netflixSerial' element={<NetflixSerial/>}/>
    <Route path='/teamName' element={<TeamDetails/>}/>
    <Route path='/team/:name' element={<Team/>} />
    <Route path='/watch/:name' element={<Watch/>}/>
    <Route path='/*' element={<ErrorComponent/>} />
   </Routes>
    </div>
  )
}

export default App
