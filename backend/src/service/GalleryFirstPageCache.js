import { getRedisClient } from '../config/redis.js'

const galleryFirstPageKey =(slug,limit)=>{
    return `gallery:${slug}:firstPage:limit:${limit}`
}

export const getGalleryFirstPage=async (slug,limit)=>{
    const redis= getRedisClient()
    if(!redis){return null} //ako redis ne postoji nema chashe

    const value= await redis.get(galleryFirstPageKey(slug, limit))
    if(!value){return null}

    return JSON.parse(value)

}
export const setGalleryFirstPage=async (slug, limit, data)=>{
     const redis= getRedisClient()
    if(!redis){return null} //ako redis ne postoji nema chashe

    await redis.set(galleryFirstPageKey(slug, limit), JSON.stringify(data),{EX:60})



}

export const deleteGalleryCachePage = async (slug)=>{
    const redis = getRedisClient()
    if(!redis){return null}

    const path= `gallery:${slug}:firstPage:limit:*`
    const keys= await redis.keys(path)

    if(keys.length>0)
    {
        await redis.del(keys)
    }
}