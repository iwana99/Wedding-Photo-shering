import { rateLimit } from 'express-rate-limit'
export const publicGalleryLimit=rateLimit(
    {
        windowMs:60*1000,
        max:120,
        standardHeaders:true,
        legacyHeaders:false,
        message:{message:"Too many requests,please try later again"}
    }
)
export const uploadLimiter=rateLimit(
    {
        windowMs:60*1000,
        max:10,
        standardHeaders:true,
        legacyHeaders:false,
        message:{
            message:"Too many uploads, try later again, max uploads is 10"
        }
    }
)
