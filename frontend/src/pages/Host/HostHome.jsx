import { SignOutButton, useAuth } from '@clerk/react'
import { FaSignInAlt } from "react-icons/fa";
import { Navigate, useNavigate } from "react-router-dom";
import { useEvent } from '../../hooks/useEvent';
import { useEffect } from 'react';
import { useState } from 'react';
import CreateEvent from '../Host/CreateEvent.jsx';


const HostHome = () => {
    const {getAllEvent,events,deleteEvent}=useEvent();
     const {isSignedIn} = useAuth();
      const { getToken } = useAuth();
     const [activeSection, setActiveSection] = useState();
     const[deleteModel,setDeleteModel]=useState(false)
const [deleteMode, setDeleteMode] = useState(false);
const [selectedEventId, setSelectedEventId] = useState(null);
const [selectedEvent, setSelectedEvent] = useState(null);



const navigate = useNavigate();



      const navigationButton=
    "text-xl font-semibold hover:underline text-black flex flex-col items-center ";
   
    useEffect(()=>{
    getAllEvent()
  },[])

    function handleEventClick(eventId) {
    navigate(`/host/events/${eventId}`);
  }
  const handleDelete = async () => {
    try {
      const token = await getToken();

      await deleteEvent(selectedEventId,token);
      getAllEvent();

      setDeleteModel(false);
            setSelectedEventId(null);
    } catch (error) {
      console.error(error);
    }
  };

    if (!isSignedIn) {
    return <Navigate to="/host" replace />;
  }
  
  
  return (
    <>
   
  
        {isSignedIn?
        <SignOutButton redirectUrl="/host">
        
        <button className= {navigationButton}> <FaSignInAlt />Sign Out</button>
        </SignOutButton>
        :null}
        <h1>HostHome</h1>
<div className="relative">
        <button onClick={()=>setActiveSection((prev) => !prev) } className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded">Kreiraj dogadjaj</button>
     {activeSection && 
     
       <CreateEvent />
     }
     </div>
      <button
  type="button"
  onClick={() => setDeleteMode((previous) => !previous)}
  className="rounded bg-red-500 px-4 py-2 font-bold text-white hover:bg-red-700"
>
  {deleteMode ? "Otkaži brisanje" : "Izbriši događaj"}
</button>
     
      
     
    


<div className="relative ml-4 grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7">
   {events.map((event) => (
    <div key={event._id} className='relative rounded-2xl border border-gray-200 bg-white p-4 shadow-2xl w-60 h-30 mt-4' onClick={()=>{handleEventClick(event._id)}}>
 {deleteMode && (
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            setDeleteModel(true);
            setSelectedEventId(event._id);
            setSelectedEvent(event)

            
           
          }}
          className="absolute right-1 top-1 flex h-7 w-7 items-center justify-center rounded-full bg-red-500 font-bold text-white hover:bg-red-700"
        >
          ×
        </button>
      )}

      <h2><strong>Ime dogadjaja :</strong> {event.title}</h2>
     <p><strong>Ime para:</strong> {event.coupleName}</p>
     <p><strong>Putanja:</strong> {event.slug}</p>
      
    </div>
    
))}
     {deleteModel && (
        <div className="fixed inset-0 flex items-start justify-center bg-black/30">
          <div className="bg-white p-4">
            <p>Da li ste sigurni da zelite da izbrisete dogadjaj {selectedEvent?.title}?</p>
            <button
              type="button"
              onClick={() => {
                
                
                 handleDelete();
              }}
              className="mr-2 rounded bg-red-500 px-4 py-2 font-bold text-white hover:bg-red-700"
            >
              Da
            </button>
            <button
              type="button"
              onClick={() => {
                setDeleteModel(false);
                setSelectedEventId(null);
              }}
              className="rounded bg-gray-500 px-4 py-2 font-bold text-white hover:bg-gray-700"
            >
              Ne
            </button>
          </div>
        </div>
      )}
    </div>
    
   </>
  )
}

export default HostHome