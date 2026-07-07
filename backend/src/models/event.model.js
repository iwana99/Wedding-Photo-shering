import mongoose from 'mongoose'

const eventSchema= new mongoose.Schema({
    title:{type:String,required:true,index:true},
    slug:{
        type:String,
        require:true,
        unique:true,
        lowerCase:true,
        
    },
    eventNames:{type:String,trim:true},
    date:{type:Date,required:true},
    ownerId:{type:String,require:true,index:true},
    isPrivate:{
        type:Boolean,
        default:true,
    },
    eventCode:{
        type:String,
        require:true
    },
    isPublished:{
        type:Boolean, 
        default:true
    }
   
   
},{timestamps:true})

export const Event= mongoose.models.Event || mongoose.model("Event",eventSchema);
