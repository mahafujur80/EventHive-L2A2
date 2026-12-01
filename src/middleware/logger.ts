
import { NextFunction, Request, Response } from "express";

const logger = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  const log = `Method: ${req.method} and Url: ${req.url} Request Time: ${Date.now()}`;

  console.log(log);

  next();
};

export default logger;
