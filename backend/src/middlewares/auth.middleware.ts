import {Request,Response,NextFunction} from 'express'
import jwt, { JwtPayload } from 'jsonwebtoken'


export interface authrequest extends Request{
    user?:string|JwtPayload;
}


const authMiddleware=(req:authrequest,res:Response,next:NextFunction)=>
{
    try{
        const authheader=req.headers["authorization"];
        const token=authheader && authheader.split(" ")[1];
        if(!token)
        {
            return res.status(401).json({message:"Access denied,No token is provied"});
        }
        const secret_key="SomeRandomText";
        const decode=jwt.verify(token,secret_key);
        req.user=decode;
        next()
    }catch(error)
    {
        return res.status(403).json({message:"Invalid or Expire Token"})
    }
}


export default authMiddleware;