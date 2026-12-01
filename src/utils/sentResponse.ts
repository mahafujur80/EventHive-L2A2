import  { Response } from "express";
import  { ResType } from "../types";
const sentResponse = <T>(res:Response, data:ResType<T>)=>{
res.status(data.statusCode).json({
    success: data.success,
    message: data.message,
    data: data.data,
    error: data.error
})
};

export default sentResponse;