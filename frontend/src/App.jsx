
import {Routes,Route} from "react-router-dom"
import {LoadingState} from "./pages/LoadingState.jsx"
import {ErrorState} from "./pages/ErrorState.jsx"
import GalleryPhoto from "./pages/GalleryPhoto.jsx"
import Home from "./pages/Home.jsx"

import HostHome from "./pages/Host/HostHome.jsx"
import Host from "./pages/Host/Host.jsx"

import UploadPhoto from "./pages/UploadPhoto.jsx"
import EventListPhoto from "./pages/Host/EventListPhoto.jsx"
function App() {

  const handleRetry=()=>{
    window.location.reload()
  }


  return (
   <Routes>
    <Route path="/:slug" element={<Home />}/>
    <Route path="/loading" element={<LoadingState/>}/>
    <Route path="/error" element={<ErrorState onRetry={handleRetry}/>}/>
    <Route path="/photo/:slug/photos" element={<GalleryPhoto/>}/>
    <Route path="/upload/:slug/photo" element={<UploadPhoto/>}/>
    <Route path="/hostHome" element={<HostHome/>}/>
      <Route path="/host" element={<Host/>}/>
      <Route path="/host/events/:eventId" element={<EventListPhoto/>}/>
    </Routes>
  )
}

export default App
