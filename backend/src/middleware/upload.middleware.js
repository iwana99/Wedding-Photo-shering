import multer from 'multer'

const expectedType= new Set(["image/jpeg,image/png"]);

const storage= multer.memoryStorage();

export const uploadPhoto= multer({storage,
    limits:{fileSize:10*1024*1024,files:10},
    fileFilter:(req,file,cd)=>{
        if(!expectedType.has(file.mimetype))
        {
             const error = new Error("Only JPG, PNG  images are allowed");
      error.statusCode = 400;
      return cb(error);
        }
        cd(null,true)
    }

}).array("photos",10);