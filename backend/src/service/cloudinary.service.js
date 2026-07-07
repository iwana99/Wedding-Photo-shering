import dotenv from 'dotenv'
import {v2 as cloudinary} from 'cloudinary'

dotenv.config()
export const createCloudinarySignature=({folder})=>{
    const timeStamp= Math.round(Date.now()/1000);

    const paramsToSignature={
        timeStamps,folder
    }

    const signature=cloudinary.utils.api_sign_request(
        paramsToSignature, 
    process.env.CLOUDINARY_SECRET);

    return {
        timeStamp,
        folder,
        signature,
       api_key: process.env.CLOUDINARY_KEY,
       cloudName: process.env.CLOUDINARY_NAME
      

    }





}

export const createThumbnailUrl=(publicId)=>{
    // Build a 300x300 thumbnail URL
return cloudinary.url(publicId,
 
    {width: 300,
     height: 300,
      crop: 'fill',
    quality: 'auto', fetch_format: 'auto' }
  
);
}

export const deleteFromCloudinary=(publicId)=>{
    return cloudinary.uploader.destroy(publicId,{resource_type:"photo"})

}