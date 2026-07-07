import { Event } from '../models/event.model.js'
import { Photo } from '../models/photo.model.js'

export const ownerMiddleware = async (req, res, next) => {
  try {
    let event = null;
    let photo = null;

    if (req.params.eventId) {
      event = await Event.findById(req.params.eventId);
    }
    if (req.params.photoId) {
      photo =  await Event.findById(photo.eventId);
      }
    if (
        req.params.eventId &&
        photo.eventId.toString() !== req.params.eventId
      ) {
        return res.status(400).json({
          message: "Photo does not belong to this event",
        });
      }
    if (!event) {
      return res.status(404).json({ message: "Not found" });
    }

    if (String(event.ownerId) !== req.user.sub) {
      return res.status(403).json({ message: "Forbidden" });
    }    

    next();
  } catch (err) {
    next(err);
  }
};