import Router from 'express'
import {sentCreateSignature
,completeDirectUpload} from '../controllers/directUploadPhoto.controller.js'

export const DirectUploadRoute= Router();

const route= DirectUploadRoute;

route.post('/:slug/photo/signature',sentCreateSignature
);
route.post('/:slug/photo/complete',completeDirectUpload)
