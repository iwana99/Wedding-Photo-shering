import { useEffect } from "react"
import { usePhotos } from "../../hooks/usePhotos"
import { useParams } from "react-router-dom"
import { useAuth } from "@clerk/react"
import { useNavigate } from "react-router-dom"
import { useState } from "react"
import { createCloudinaryDownloadUrl } from "../../cloudinaryDownload.js"
const EventListPhoto = () => {
  const {getAllPhotosFromEvent,photos,loading,error}=usePhotos()
 const { eventId } = useParams();
  const { getToken } = useAuth();
  const navigate = useNavigate();
  const[fullPhoto,setFullPhoto]=useState(false)
  const[photo,setPhoto]=useState(null)
useEffect(() => {
    const loadPhotos = async () => {
      const token = await getToken();

      await getAllPhotosFromEvent(eventId, token);
    };

    if (eventId) {
      loadPhotos();
    }
  }, [eventId, getToken, getAllPhotosFromEvent]);
 function handleBack() {
   navigate("/hostHome");
 }
 function handleDownload() {
  if (!photo?.imageUrl) {
    console.error("Fotografija nema imageUrl");
    return;
  }

  const fileName = `wedding-photo-${photo._id}`;

  const downloadUrl = createCloudinaryDownloadUrl(
    photo.imageUrl,
    fileName
  );

  const link = document.createElement("a");

  link.href = downloadUrl;
  link.style.display = "none";

  document.body.appendChild(link);
  link.click();
  link.remove();
}

  if(loading) return <h1>loading...</h1>
  if(error) return <h1>{error}</h1>

 if(photos.length===0) return <h1> Nema slika u ovom dogadjaju
  <button className="bg-emerald-400 hover:bg-emerald-600 text-white font-bold py-2 px-4 rounded"
 onClick={handleBack}>
  Vrati se</button>
 </h1>
 

  return (
    <>
    <button className="bg-emerald-400 hover:bg-emerald-600 text-white font-bold py-2 px-4 rounded"
 onClick={handleBack}>
  Vrati se</button>
    <div className="grid grid-cols-3 md:grid-cols-4 lg:grid-cols-5 ml-4">
      {photos.map((photo) => (
        <img
          key={photo._id}
          src={photo.thumbnailUrl}
          onClick={() => {setFullPhoto(true), setPhoto(photo)}}
          alt="Wedding photo"
          className="h-30 w-40 rounded-xl object-cover mt-4 hover:scale-110"
        />))}
       {fullPhoto && photo && (
  <div
    className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
    onClick={() => setFullPhoto(false)}
  >
    <div
      className="relative flex max-h-[95vh] w-full max-w-5xl flex-col overflow-hidden rounded-2xl bg-white shadow-2xl"
      onClick={(event) => event.stopPropagation()}
    >
      {/* Zaglavlje */}
      <div className="flex items-center justify-between border-b border-gray-200 px-5 py-3">
        <h2 className="text-lg font-semibold text-gray-800">
          Pregled fotografije
        </h2>

        <button
          type="button"
          onClick={() => setFullPhoto(false)}
          className="flex h-9 w-9 items-center justify-center rounded-full bg-gray-100 text-xl font-bold text-gray-600 transition hover:bg-red-500 hover:text-white"
          aria-label="Zatvori fotografiju"
        >
          ×
        </button>
      </div>

      {/* Slika */}
      <div className="flex min-h-0 flex-1 items-center justify-center bg-gray-950 p-4">
        <img
          src={photo.imageUrl}
          alt="Wedding photo"
          className="max-h-[70vh] max-w-full rounded-lg object-contain"
        />
      </div>

      {/* Akcije */}
      <div className="flex flex-col-reverse gap-3 border-t border-gray-200 px-5 py-4 sm:flex-row sm:justify-end">
        <button
          href={photo.imageUrl}
           onClick={handleDownload}
  disabled={!photo?.imageUrl}
          className="rounded-lg bg-emerald-500 px-5 py-2 text-center font-semibold text-white transition hover:bg-emerald-600"
        >
          Skini sliku
        </button>

        <button
          type="button"
          className="rounded-lg bg-red-500 px-5 py-2 font-semibold text-white transition hover:bg-red-600"
        >
          Izbriši sliku
        </button>
      </div>
    </div>
  </div>
)}
    </div>
    
    </>
  )
}

export default EventListPhoto