import  { Request, Response } from "express";
import { authService } from "./auth.service";
import sentResponse from "../../utils/sentResponse";

const createUser = async (req:Request, res:Response)=>{
    try {
        const result = await authService.createUserIntoDb(req.body);
      
        sentResponse(res, {
            statusCode: 200,
            success: true,
            message: "user created successfully",
            data: result,
        })
        
    } catch (error) {
        sentResponse(res, {
            statusCode: 500,
            success: false,
            message: error instanceof Error ? error.message : "Internal Server Error",
            error: error,
        })
    }
};

const logInUser = async(req:Request, res:Response)=>{
try {
    const result = await authService.logInUserIntoDB(req.body)
    
        sentResponse(res, {
            statusCode: 200,
            success: true,
            message: "Login success",
            data: result,
        })
} catch (error) {
    sentResponse(res, {
        statusCode: 500,
        success: false,
        message: error instanceof Error? error.message : "Internal server error",
        error: error
    })
}
}

export const authController = {
    createUser,
    logInUser
};