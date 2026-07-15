
import Photo from '../models/photo.model.js'
import Event from '../models/event.model.js'
export const getAllPhotos =async(req,res,next)=>{
  try{
   const { slug } = req.params;

    const event = await Event.findOne({
      slug,
      isPublished: true,
    });

    if (!event) {
      return res.status(404).json({
        message: "Event not found",
      });
    }

    const photos = await Photo.find({
      eventId: event._id,
    })
      .sort({ createdAt: -1 })
      .lean();
      if(!photos) return res.status(404).json({message:"Photos not found"})

   
    res.status(200).json({photos});
}
catch(error){
    return next(error)
}
}

export const DeletePhoto = async(id)=>{}