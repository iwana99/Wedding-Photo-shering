import {create} from 'zustand'
import {api} from "../lib/axios.js"
export const useEvent= create((set)=>({
    events:[],
    loading:false,
    error:false,
    getAllEvent:async()=>{
        try {
            set({loading:true,error:false})
            const {data}= await api.get(`/api/events`)
            set({events:data.events
                ,loading:false})
            
        } catch (error) {
            set({error:error.response.data.error||error.message,
                loading:false
            })
        }
    },
    createEvent:async(formData)=>{
       
        try {
             const { data } = await api.post("/api/events", formData);
          set((state) => ({
      events: [...state.events, data.event],
      loading: false,
    }));

    return data.event;
        } catch (error) {
            set({error:error.response.data.error||error.message,
                loading:false
            })
        }
    },
deleteEvent: async (eventId, token) => {
  try {
    const { data } = await api.delete(
      `/api/events/${eventId}`,
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );

    return data;
  } catch (error) {
    console.error(error);
    throw error;
  }
},
})) 
    