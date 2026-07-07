const expectedType= new Set(["image/jpeg"]);

const storage= multer.memoryStorage();

export const uploadPhoto= multer({storage,
    limits:{fileSize:10*1024*1024,files:10},
    fileFilter:(req,file,cd)=>{
        if(!expectedType.has(file.mimetype))
        {
            return cd(null,false)
        }
        cd(null,true)
    }

}).array("photos",10);