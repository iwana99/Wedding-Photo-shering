import Event from '../models/event.model.js'
import {getCachedPublicEvent,setCachedPublicEvent} from '../service/eventCache.service.js'
import Photo from '../models/photo.model.js'

const slugify = (value) => {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-");
};
export const CreateEvent = async (req, res,next) => {
  try{

  const {title,date,eventCode,coupleName}=req.body


  const baseSlug= slugify(`${coupleName}-${new Date(date).getFullYear()}`)
 const exist= await Event.findOne({slug:baseSlug})

 const slug = exist ? `${baseSlug}-${Date.now()}` : baseSlug;

  const event = await Event.create({
    title:title,
    slug:slug,
    coupleName:coupleName,
    eventCode:eventCode,
    ownerId: req.user?.sub,
    date:date
  })

 
  res.status(201).json({event})

  }
  catch(error){
    return next(error)
  }
  

}
export const GetAllEvent = async (req, res, next) => {
  try {
    const ownerId = req.user?.sub;

    if (!ownerId) {
      return res.status(401).json({
        message: "User is not authenticated",
      });
    }

    const events = await Event.find({
      ownerId,
    });

    if(!events) return res.status(404).json({message:"Events not found"})

    

    return res.status(200).json({
      events,
    });
  } catch (error) {
    return next(error);
  }
};

export const GetAllPhotosFromEvent = async (req, res, next) => {
  try {
    const {eventId}= req.params
    const ownerId = req.user?.sub;

    if (!ownerId) {
      return res.status(401).json({
        message: "User is not authenticated",
      });
    }
    const event = await Event.findOne({
      _id:eventId,
      ownerId,
    })
    if(!event) return res.status(404).json({message:"Event not found"})
      const photos = await Photo.find({
      eventId
    }).sort({ createdAt: -1 });

    if(!photos) return res.status(404).json({message:"Photos not found"})
    return res.status(200).json({
      photos,
    });
  } catch (error) {
    return next(error);
  }
}

export const deleteEvent= async(req,res)=>{
  const {eventId}= req.params
  const ownerId = req.user?.sub;

  const event= await Event.findOne(
    {
      _id:eventId,
      ownerId
    }
  )
  if(!event) return res.status(404).json({message:"Event not found"})

  await event.deleteOne()
  return res.status(200).json({message:"Event deleted",event})
}