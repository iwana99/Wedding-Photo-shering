import { api } from "./lib/axios.js";
export async function uploadPhotoDirectlyToCloudinary({
  slug,
  file,
 
  eventCode,
}) {
  const signatureResponse = await api.post(
      `/api/upload/${slug}/photo/signature`,
    {
      eventCode
    }
  );

  const {
    cloudName,
    apiKey,
    timestamp,
    signature,
    folder,
  } = signatureResponse.data;

  const cloudinaryFormData = new FormData();

  cloudinaryFormData.append("file", file);
  cloudinaryFormData.append("api_key", apiKey);
  cloudinaryFormData.append("timestamp", timestamp);
  cloudinaryFormData.append("signature", signature);
  cloudinaryFormData.append("folder", folder);

  const cloudinaryResponse = await fetch(
    `https://api.cloudinary.com/v1_1/${cloudName}/image/upload`,
    {
      method: "POST",
      body: cloudinaryFormData,
    }
  );

 if (!cloudinaryResponse.ok) {
  const errorData = await cloudinaryResponse.json();

  console.log("Cloudinary error:", errorData);

  throw new Error(
    errorData?.error?.message ||
    "Cloudinary upload failed"
  );
}

  const cloudinaryResult = await cloudinaryResponse.json();

  const completeResponse = await api.post(
     `/api/upload/${slug}/photo/complete`,
    {
      publicId: cloudinaryResult.public_id,
    
      eventCode,
    }
  );

  return completeResponse.data;
}
