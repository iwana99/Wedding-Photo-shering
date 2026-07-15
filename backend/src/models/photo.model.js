import mongoose from 'mongoose'

const photoSchema= new mongoose.Schema({

    eventId:{
        type: mongoose.Types.ObjectId,
        ref:"Event",
        require:true,
        index:true

    },
    imageUrl:{
        type:String,
        require:true
    },
    thumbnailUrl:{
        type:String,
        require:true
    },
    publicId:{
        type:String,
        require:true
    },
    sizeBytes:{
        type:String,
        
    },
    mimeType:{
        type:String,
       
    },
    createdBy:{
        type:String,
        require:true,
        default:"Guest",
        trim:true
    },
    contentHash:{
        type:String
    }

},{timestamps:true})


const Photo= mongoose.models.Photo||mongoose.model("Photo",photoSchema)

export default Photo