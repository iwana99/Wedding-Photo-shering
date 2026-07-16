import { useState } from 'react'
import { useEvent } from '../../hooks/useEvent.js'

import QRCode from "qrcode";
const CreateEvent = () => {
    const [loading, setLoading] = useState(false);
    const [eventCode, setEventCode] = useState("");
    const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
    const [coupleName, setCoupleName] = useState("");
    const [title, setTitle] = useState("");
    const [message, setMessage] = useState("");

      const [qrCodeUrl, setQrCodeUrl] = useState("");
const [publicEventUrl, setPublicEventUrl] = useState("");
const [createdEvent, setCreatedEvent] = useState(null);

    const {createEvent}=useEvent()
     async function submitHandler(event) {

        event.preventDefault();
 const formData = {
      title,
      
      date,
      eventCode,coupleName
    };

 try {
      setLoading(true);

      const newEvent = await createEvent(formData);

      console.log("NEW EVENT:", newEvent);

        const appUrl =
      import.meta.env.VITE_PUBLIC_APP_URL

    // Ovo mora odgovarati tvojoj ruti u App.jsx
    const guestUrl = `${appUrl}/event/${newEvent.slug}`;

    const generatedQrCode = await QRCode.toDataURL(
      guestUrl,
      {
        width: 300,
        margin: 2,
        errorCorrectionLevel: "M",
      }
    );

    setCreatedEvent(newEvent);
    setPublicEventUrl(guestUrl);
    setQrCodeUrl(generatedQrCode);

      setTitle("");
      setCoupleName("");
      setEventCode("");
      setMessage("Dogadjaj je uspešno kreiran.");
    } catch (error) {
      console.error("Create event error:", error);

      setMessage("Greška pri kreiranju dogadjaja.");
    } finally {
      setLoading(false);
    }
    }
  return (
   <div className="absolute top-full z-50 mt-4 max-h-[80vh] w-96 max-w-[90vw] overflow-y-auto rounded-2xl border border-gray-200 bg-white p-6 shadow-2xl">
    <form className="flex flex-col gap-4"onSubmit={submitHandler}>
        <div className="flex flex-col gap-2">
        <label>Ime dogadjaja</label>
        <input type="text" id="title"
         value={title}
         onChange={(event) =>
              setTitle(event.target.value)
            }
        className="w-full rounded-xl border border-gray-300 px-4 py-3 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
           />
        <label>Imena parova</label>
        <input type="text" id="coupleNames" 
        value={coupleName}
         onChange={(event) =>
              setCoupleName(event.target.value)
            }
        className="w-full rounded-xl border border-gray-300 px-4 py-3 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100" />
        <label>Datum</label>
        <input type="date" id="date" 
         value={date}
         onChange={(event) =>
              setDate(event.target.value)
            }
        className="w-full rounded-xl border border-gray-300 px-4 py-3 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100" />
        <label>Kod dogadjaja</label>
       
        <input type="text" id="eventCode" 
        placeholder="Kod dogadjaja" 
        value={eventCode}
         onChange={(event) =>
              setEventCode(event.target.value)
            }
        className="w-full rounded-xl border border-gray-300 px-4 py-3 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"/>

         <button
          type="submit"
          disabled={loading}
          className="w-full rounded-xl bg-blue-600 py-3 font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
        >
          {loading ? "Šaljem..." : "Pošalji"}
        </button>
        
        {message && (
          <p className="text-center text-sm text-gray-700">
            {message}
          </p>
        )}
        
</div>

    </form>
    {qrCodeUrl && createdEvent && (
  <div className="mt-6 rounded-2xl border border-gray-200 bg-gray-50 p-4 text-center">
    <h2 className="text-lg font-semibold text-gray-800">
      QR kod za {createdEvent.title}
    </h2>

    <p className="mt-1 text-sm text-gray-600">
      Gosti skeniranjem otvaraju stranicu događaja.
    </p>

    <img
      src={qrCodeUrl}
      alt={`QR kod za ${createdEvent.title}`}
      className="mx-auto mt-4 h-60 w-60 rounded-xl bg-white p-2"
    />

    <p className="mt-3 break-all text-xs text-gray-500">
      {publicEventUrl}
    </p>

    <a
      href={qrCodeUrl}
      download={`qr-${createdEvent.slug}.png`}
      className="mt-4 inline-block rounded-xl bg-emerald-500 px-5 py-2 font-semibold text-white hover:bg-emerald-600"
    >
      Skini QR kod
    </a>
  </div>
)}
    </div>
  )
}

export default CreateEvent