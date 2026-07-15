import Event from '../models/event.model.js'
import {cloudinary} from '../config/cloudinary.js'
import {createCloudinarySignature,createThumbnailUrl} from '../service/cloudinary.service.js'
import Photo from '../models/photo.model.js'
export const sentCreateSignature=async(req,res,next)=>{
    try{
    const {slug}= req.params
    const {eventCode}= req.body

    const event =await Event.findOne({slug,isPublished:true})

    if(!event)
    {return res.status(404).json({message:"Event not found"})}

    if(event.isPrivate && event.eventCode !== eventCode){
        return res.status(403).json({message:"Invalid upload code"})
    }
    const folder= `wedding/${event.slug}/`
    const signature= createCloudinarySignature({folder})

    return res.status(200).json(signature);
}
catch(error){
console.error("Signature error:", error);
    return next(error)
}
}
export const completeDirectUpload=async(req,res,next)=>{
try{
     const {slug}= req.params
    const {eventCode,publicId}= req.body

    const event =await Event.findOne({slug,
        isPublished:true
    })

    if(!event)
    {return res.status(404).json({message:"Event not found"})}

    if(event.isPrivate && event.eventCode !== eventCode){
        return res.status(403).json({message:"Invalid upload code"})
    }
    const expectedFolder= `wedding/${event.slug}/`
     if(!publicId.startsWith(expectedFolder))
    { return res.status(400).json({message:"Invalid public id"})}


       const resource = await cloudinary.api.resource(publicId, {
  resource_type: "image",
  image_metadata: true,
});

      const contentHash = resource.etag;

if (!contentHash) {
  return res.status(400).json({
    message: "Cloudinary nije vratio hash fotografije",
  });
}

const existingPhoto = await Photo.findOne({
  eventId: event._id,
  contentHash,
});

if (existingPhoto) {
  return res.status(409).json({
    message: "Ova fotografija je već poslata",
  });
}
       

       const thumbnailUrl= createThumbnailUrl(resource.public_id)

       const photo= await Photo.create({
        eventId:event._id,
        imageUrl:resource.secure_url,
        thumbnailUrl,
        publicId,
        sizeBytes:resource.bytes,
        mimeType:`image/${resource.format}`,
        contentHash
       })
       

    return res.status(201).json(photo)


    

}
catch(error){
    console.log("Direct upload error",error)
    return next(error)
}

}