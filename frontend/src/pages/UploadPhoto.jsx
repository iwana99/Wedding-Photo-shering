import { useState } from "react";
import { uploadPhotoDirectlyToCloudinary } from "../uploadPhotoDirectlyToCloudinary.js";

const UploadPhoto = ({ slug }) => {
  const [file, setFile] = useState(null);
  const [eventCode, setEventCode] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const handleUpload = async (event) => {
    event.preventDefault();

    if (!file) {
      setMessage("Izaberi sliku prvo.");
      return;
    }

    try {
      setLoading(true);
      setMessage("");

      await uploadPhotoDirectlyToCloudinary({
        slug,
        file,
        eventCode,
      });

      setMessage("Slika je uspešno poslata.");
      setFile(null);
      setEventCode("");
    } catch (error) {
      const backendMessage =
        error.response?.data?.message ||
        error.message ||
        "Greška pri uploadu slike.";

      setMessage(backendMessage);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="absolute top-full z-50 mt-4 w-96 max-w-[90vw] rounded-2xl border border-gray-200 bg-white p-6 shadow-2xl">
      <div className="mb-5">
        <h2 className="text-xl font-bold text-gray-900">
          Podeli fotografiju
        </h2>

        <p className="mt-1 text-sm text-gray-500">
          Unesi kod događaja i izaberi fotografiju.
        </p>
      </div>

      <form
        className="flex flex-col gap-4"
        onSubmit={handleUpload}
      >
        <div>
          <label
            htmlFor="uploadCode"
            className="mb-1 block text-sm font-medium text-gray-700"
          >
            Event code
          </label>

          <input
            id="uploadCode"
            type="text"
            placeholder="Kod za upload"
            value={eventCode}
            onChange={(event) =>
              setEventCode(event.target.value)
            }
            className="w-full rounded-xl border border-gray-300 px-4 py-3 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
          />
        </div>

        <div>
          <label
            htmlFor="photo"
            className="mb-1 block text-sm font-medium text-gray-700"
          >
            Fotografija
          </label>

          <input
            id="photo"
            type="file"
            accept="image/jpeg,image/png"
            onChange={(event) =>
              setFile(event.target.files?.[0] || null)
            }
            className="w-full cursor-pointer rounded-xl border border-dashed border-gray-300 p-3 text-sm text-gray-600 file:mr-4 file:rounded-lg file:border-0 file:bg-blue-50 file:px-4 file:py-2 file:font-medium file:text-blue-700 hover:border-blue-400"
          />
        </div>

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
      </form>
    </div>
  );
};

export default UploadPhoto;