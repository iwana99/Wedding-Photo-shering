import { Router } from 'express'
import {CreateEvent,GetAllEvent,GetAllPhotosFromEvent,deleteEvent} from '../controllers/event.controller.js'
import {auth} from '../middleware/auth.js'
export const EventRoute= Router();
const route= EventRoute;

route.post('/',auth,CreateEvent);
route.get('/',auth,GetAllEvent)
route.get('/:eventId',auth,GetAllPhotosFromEvent)
route.delete('/:eventId',auth,deleteEvent)
