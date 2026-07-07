export const ownerMiddleware=(req,res,next)=>{
const event=null;
const photo=null;

if(req.params.eventId){
    event=await Event.findById(req.params.eventId)
}
if(req.params.photoId){
    photo=await Photo.findById(req.params.photoId)
}
if(!event && !photo){
    return res.status(401).json({message:"Unauthorized"})
}

if(event.ownerId!==req.user.sub){
    return res.status(401).json({message:"Unauthorized"})
}


next()


}