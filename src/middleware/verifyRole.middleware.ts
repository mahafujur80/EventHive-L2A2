import { NextFunction, Request, Response } from "express";
import auth from "./auth.middleware";
import sentResponse from "../utils/sentResponse";

const verifyRole = (...roles: string[])=>{
    return (req:Request, res:Response, next:NextFunction)=>{
        if(!req.user || !roles.includes(req.user.role)){
        sentResponse(res, {
            statusCode: 403,
            success:false,
            message: "Forbidden: You don't have access!"
        })
        }
    }
};

export default verifyRole;