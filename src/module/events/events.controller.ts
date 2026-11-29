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


const getAllEvent = async(req:Request, res:Response)=>{
try {
  const {search} = req.query;
  const result = await eventService.getAllEventFromDB(search as string)

  sentResponse(res, {
      statusCode: 200,
      success: true,
      message: "Event Retrieve Successfully",
      data: result.rows,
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

const getSingleEvent = async(req:Request, res:Response)=>{
  try {
    const {id} = req.params;
    const result = await eventService.getSingleEventFromDB(Number(id));

    sentResponse(res, {
      statusCode: 200,
      success: true,
      message: "Event Retrieve Successfully",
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

const updateEvent = async(req:Request, res:Response)=>{
try {
  const {id} = req.params;

  const isEmpty = Object.keys(req.body).length === 0;
  
  if(isEmpty){
 return sentResponse(res, {
    statusCode: 400,
    success: false,
    message: "Request body cannot be empty"
  })
  };

  const result = await eventService.updateEventIntoDB(req.body, Number(id))

  sentResponse(res, {
    statusCode: 200,
    success: true,
    message: "Event Update successfully",
    data: result
  })
} catch (error) {
  sentResponse(res, {
    statusCode: 500,
    success: false,
    message: error instanceof Error ? error.message : "something wrong!"
  })
}
};

export const eventController = {
    createEvent,
    getAllEvent,
    getSingleEvent,
    updateEvent
}
