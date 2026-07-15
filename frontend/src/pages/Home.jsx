
import { useState } from "react"
import UploadPhoto from "./UploadPhoto";
import GalleryPhoto from "./GalleryPhoto";
import { useParams } from "react-router-dom";

const Home = () => {
    const [activeSection, setActiveSection] = useState("upload");
     const { slug } = useParams();
      
  return (
    <div className="flex flex-col p-5 items-center bg-gray-900 h-screen gap-4 ">
   
    <h1 className="text-3xl font-bold text-white caveat-brush-regular text-center">  Podeli svoj pogled na našu uspomenu</h1>
    <p className="text-2xl font-bold text-white text-center"> {slug}</p>

    <div className="flex justify-center items-center gap-4  m-10 relative">
        
        <button onClick={()=>setActiveSection("upload")} className="bg-emerald-400 hover:bg-emerald-600 text-white font-bold py-2 px-4 rounded">Podeli fotografije</button>

        <button onClick={()=>setActiveSection("photos")} className="bg-blue-400 hover:bg-blue-600 text-white font-bold py-2 px-4 rounded">Pogledaj fotografije</button>
        {activeSection === "upload" && (
           <UploadPhoto slug={slug} />
        )}

        {activeSection === "photos" && (
           <GalleryPhoto slug={slug} />
        )}
    </div>
    
    </div>
  )
}

export default Home