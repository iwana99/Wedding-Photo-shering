import mongoose from 'mongoose'

const eventSchema= new mongoose.Schema({
    title:{type:String,required:true,index:true},
    slug:{
        type:String,
        required:true,
        unique:true,
        lowercase:true,
        
    },
    coupleNames:{type:String,trim:true},
    date:{type:Date,required:true},
    ownerId:{type:String,required:true,index:true},
    isPrivate:{
        type:Boolean,
        default:true,
    },
    eventCode:{
        type:String,
        required:true
    },
    isPublished:{
        type:Boolean, 
        default:true
    }   
   
},{timestamps:true})

 const Event= mongoose.models.Event || mongoose.model("Event",eventSchema);
export default Event