import { NextFunction, Request, Response } from "express";
import sentResponse from "../utils/sentResponse";
import jwt, { JwtPayload } from "jsonwebtoken";
import config from "../config";
import { pool } from "../db";

const auth = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const token = req.headers.authorization;
    if (!token) {
     return sentResponse(res, {
        statusCode: 401,
        success: false,
        message: "unauthorize access",
      });
    };

    const decoded = jwt.verify(token as string, config.jwtSecret) as JwtPayload  // need add type

    const user = await  pool.query(`
        SELECT * FROM users WHERE email=$1
        `,[decoded.email]);
    if(user.rowCount === 0){
      return  sentResponse(res, {
        statusCode: 404,
        success: false,
        message: "user not found",
      });
    };

    req.user = decoded;

    next();
  } catch (error) {
    console.log(error);
    next(error);
  }
};

export default auth;
