import Router from 'express'
import {GetAllPhoto,DeletePhoto} from '../controllers/photo.controller.js'
export const PhotoRoute= Router();

const route= PhotoRoute;


route.get('/getAll',GetAllPhoto)
route.delete('/delete/:id',DeletePhoto)