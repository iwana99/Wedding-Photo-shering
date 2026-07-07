import {getAuth} from '@clerk/express'
export const auth = (req, res, next) => {
    const auth=getAuth(req);

    if(!auth.userId){
        return res.status(401).json({message:"Unauthorized"})
    }
    req.user={
        sub:auth.userId
    }
    next()
};