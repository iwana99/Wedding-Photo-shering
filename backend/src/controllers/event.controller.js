import Event from '../models/event.model.js'
import {getCachedPublicEvent,setCachedPublicEvent} from '../service/eventCache.service.js'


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
    ownerId: req.user?.sub || "test-owner",
    date:date
  })

 
  res.status(201).json(event)

  }
  catch(error){
    return next(error)
  }
  

}
export const GetAllEvent = async (req, res,next) => {
   try {
    const { slug } = req.params;

    const cachedEvent = await getCachedPublicEvent(slug);

    if (cachedEvent) {
      return res.json(cachedEvent);
    }

    const event = await Event.findOne({
      slug,
      isPublished: true,
    });

    if (!event) {
      return res.status(404).json({
        message: "Event not found",
      });
    }

    await setCachedPublicEvent(slug, event);

    return res.json(event);
  } catch (error) {
    return next(error);
  }
}
