import mongoose from 'mongoose'

export const connectDB = async(url)=>{
    if(!url){
        console.log("missing db url")
        res.status(401).json({message:"Missing url"})
    }
    mongoose.set("strictQuery", true)

    await mongoose.connect(url,
        {
            serverSelectionTimeoutMS:5000,
            maxPoolSize:50
        }
    )
    console.log("DB connection success ❤❤❤")
}