import Event from '../models/event.model.js'
import {createCloudinarySignature} from '../service/cloudinary.service.js'
export const sentCreateSignature=async(req,res,next)=>{
    try{
    const slag= req.params
    const uploadCode= req.body

    const event =await Event.findOne({slag,isPublished=true})

    if(!event)
    {return res.status(404).json({message:"Event not found"})}

    if(isPrivate && event.uploadCode !== uploadCode){
        return res.status(403).json({message:"Invalid upload code"})
    }
    const folder= `wedding/$(event.slug)`
    const signature= createCloudinarySignature({folder})
}
catch(error){
    return next(error)
}
}
export const completeDirectUpload=async(req,res,next)=>{
try{
     const slag= req.params
    const {uploadCode,publicId}= req.body

    const event =await Event.findOne({slag,
        isPublished=true
    })

    if(!event)
    {return res.status(404).json({message:"Event not found"})}

    if(isPrivate && event.uploadCode !== uploadCode){
        return res.status(403).json({message:"Invalid upload code"})
    }
    const expectedFolder= `wedding/$(event.slug)`
       if(!publicId.startWith(expectedFolder))
    { return res.status(400).json({message:"Invalid public id"})}


       const resource= await cloudinary.api.resource(publicId,{resource_type:"photo"})

       const contentHash= resource.etag || resource.api
       const existingPhoto= await Photo.findOne({eventId:event._id,contentHash})

       if(existingPhoto)
       {return res.status(400).json({message:"Duplicate photo"})}

       

       const thumbnailUrl= createThumbnailUrl(publicId)

       const photo= await Photo.create({
        eventId:event._id,
        imageUrl:resource.secure_url,
        thumbnailUrl,
        publicId,
        sizeBytes:resource.bytes,
        mimeType:`photo/${resource.type}`,
        contentHash
       })
       

       return res.status(201).json(photo)


    

}
catch(error){
    return next(error)
}

}