import { Router } from "express";
import {
  sentCreateSignature,
  completeDirectUpload,
} from "../controllers/directUploadPhoto.controller.js"
import { uploadLimiter } from "../middleware/rate-limit.middleware.js";
export const directUploadRoute = Router();

directUploadRoute.post(
  "/:slug/photo/signature",
  uploadLimiter,
  sentCreateSignature
);

directUploadRoute.post(
  "/:slug/photo/complete",
  uploadLimiter,
  completeDirectUpload
);