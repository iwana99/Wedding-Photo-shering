import { Router } from 'express'
import {CreateEvent,GetAllEvent} from '../controllers/event.controller.js'

export const EventRoute= Router();
const route= EventRoute;

route.post('/create',CreateEvent);
route.get('/getAll',GetAllEvent)
