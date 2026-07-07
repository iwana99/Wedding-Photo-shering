import redis from 'redis'
const galleryFirstPageKey =(slug,limit)=>{
    return `gallery:$(slug):firstPage:limit:&(limit)`
}

export const getGalleryFirstPage=(slug,limit)=>{
    const redis= getRedis()
    if(!redis){return null} //ako redis ne postoji nema chashe

    const value= await redis.get(galleryFirstPageKey)
    if(!value){return null}

    return JSON.parse(value)

}
export const setGalleryFirstPage=(slug, limit, data)=>{
     const redis= getRedis()
    if(!redis){return null} //ako redis ne postoji nema chashe

    await redis.set(galleryFirstPageKey,JSON.stringify(data))

    

}

export const deleteGalleryCachePage = (slug)=>{
    const path= `gallery:$(slug):firstPage:limit:*`
    const key= await redis.key(path)

    if(key.length>0)
    {
        await redis.del(key)
    }
}