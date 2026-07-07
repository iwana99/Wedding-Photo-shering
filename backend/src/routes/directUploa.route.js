import { Router } from "express";
import {
  sendCreateSignature,
  completeDirectUpload,
} from "../controllers/directUploadPhoto.controller.js";
import { uploadLimiter } from "../middleware/rate-limit.middleware.js";
export const directUploadRoute = Router();

directUploadRoute.post(
  "/:slug/photo/signature",
  uploadLimiter,
  sendCreateSignature
);

directUploadRoute.post(
  "/:slug/photo/complete",
  uploadLimiter,
  completeDirectUpload
);