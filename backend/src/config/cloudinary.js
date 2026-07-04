import {v2 as cloudinary} from 'cloudinary'
import dotenv from 'dotenv'

dotenv.config()

 export function configCloudinary(){
    const cloudName=process.env.CLOUDINARY_NAME
    const cloudKey=process.env.CLOUDINARY_KEY
    const cloudSecret=process.env.CLOUDINARY_SECRET
    
      if (!cloudName || !cloudKey || !cloudSecret) {
    throw new Error("Cloudinary env variables are missing");
  }

  cloudinary.config({
  cloud_name: cloudName,
  api_key: cloudKey,
  api_secret: cloudSecret
})
console.log("Cloudinary is here 😁")
}
export {cloudinary};