import { useEffect } from "react"
import { usePhotos } from "../hooks/usePhotos.js"

import { useParams } from "react-router-dom"

const GalleryPhoto = () => {

    const { slug } = useParams();
    const {getAllPhotos,photos,loading,error}=usePhotos()
    useEffect(()=>{getAllPhotos(slug)},[slug,getAllPhotos])

    if(loading) return <h1>loading...</h1>
    if(error) return <h1>{error}</h1>






 

  return (
    <>

    <div className="grid grid-cols-3 gap-1 md:grid-cols-4 lg:grid-cols-5 absolute top-full z-50">
  {photos.map((photo) => (
    <img
      key={photo._id}
      src={photo.thumbnailUrl}
      alt="Wedding photo"
      className="h-30 w-40 rounded-xl object-cover mt-4 hover:scale-110"
    />
  ))}
</div>

                    
      
    </>
  )
}

export default GalleryPhoto