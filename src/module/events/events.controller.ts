import { NextFunction, Request, Response } from "express";
import sentResponse from "../../utils/sentResponse";
import auth from "../../middleware/auth.middleware";
import { eventService } from "./events.service";

const createEvent = async (req: Request, res: Response, next: NextFunction) => {
  try {
    
    const {id} = req.user!;  //? type assertion

    const result = await eventService.createEventIntoDB(req.body, Number(id));

    sentResponse(res, {
      statusCode: 200,
      success: true,
      message: "Event Created Successfully",
      data: result,
    });
  } catch (error) {
    sentResponse(res, {
      statusCode: 500,
      success: false,
      message: error instanceof Error ? error.message : "Internal Server Error",
      error: error,
    });
  }
};

export const eventController = {
    createEvent,
}
