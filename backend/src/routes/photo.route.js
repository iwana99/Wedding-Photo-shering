import Router from 'express'
import {getAllPhotos,DeletePhoto} from '../controllers/photo.controller.js'
export const PhotoRoute= Router();

const route= PhotoRoute;


route.get("/:slug/photos", getAllPhotos);
route.delete('/delete/:id',DeletePhoto)