import rateLimiter from 'express-rate-limiter'
export const publicGalleryLimit=rateLimiter(
    {
        windowMS:60*1000,
        max:120,
        standardHeader:true,
        legacyHeader:false,
        message:{message:"Too many requests,please try later again"}
    }
)
export const uploadLimiter=rateLimiter(
    {
        windowMS:60*1000,
        max:10,
        standardHeader:true,
        legacyHeader:false,
        message:{
            message:"Too many uploads, try later again, max uploads is 10"
        }
    }
)
