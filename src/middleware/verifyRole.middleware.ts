import { NextFunction, Request, Response } from "express";
import sentResponse from "../utils/sentResponse";
import { Roles } from "../types";

const verifyRole = (...roles: Roles[])=>{
    return (req:Request, res:Response, next:NextFunction)=>{
        if(!req.user || !roles.includes(req.user.role)){
        sentResponse(res, {
            statusCode: 403,
            success:false,
            message: "Forbidden: You don't have access!"
        })
        };

        next()
    }
};

export default verifyRole;