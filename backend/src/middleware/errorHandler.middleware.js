import multer from 'multer'

export const notFound=(req,res)=>{
    return res.status(404).json({message:"Route not found"})
}
export const errorHandler = (error,req,res,next)=>{

    if(error instanceof multer.MulterError)
    {
        if(error.code=== "LIMIT_FILE_COUNT")
        {
            return res.status(400).json({message:"File is too large."})
        }


    }

    const statusCode= error.statusCode || 500;
    res.status(statusCode).json({message:error.message||"Invalid server error"})
}