import {create} from 'zustand'
import {api} from "../lib/axios.js"

export const usePhotos= create((set)=>({
    photos:[],
    loading:false,
    error:true,

    getAllPhotos:async(slug)=>{
        try {
            set({loading:true,error:false})
            const {data}= await api.get(`/api/photo/${slug}/photos`)
            set({photos:data.photos
                ,loading:false})
            
        } catch (error) {
            set({error:error.response.data.error||error.message,
                loading:false
            })
        }
    }
}))