import { NextFunction, Request, Response } from "express";
import fs from "fs";

const logger = async(req:Request, res:Response, next:NextFunction)=>{
const log = `\n Method: ${req.method} and Url: ${req.url} Request Time: ${Date.now()}`;

fs.appendFile("logger.txt", log, (err)=>{
    if(err){
    return next(err);
    }
    next();
})
};

export default logger;