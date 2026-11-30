import { NextFunction, Request, Response } from "express";
import sentResponse from "../../utils/sentResponse";
import auth from "../../middleware/auth.middleware";
import { eventService } from "./events.service";
import AppError from "../../utils/AppError";

const createEvent = async (req: Request, res: Response, next: NextFunction) => {
  try {
    if (!req.user) {
      throw new AppError(404, "user not found in request");
    }

    const { id } = req.user!; //? type assertion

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

const getAllEvent = async (req: Request, res: Response) => {
  try {
    const { search } = req.query;
    const result = await eventService.getAllEventFromDB(search as string);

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

const getSingleEvent = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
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

const updateEvent = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { id } = req.params;

    if (!req.user) {
      throw new AppError(404, "user not found in request");
    }

    const { id: userId } = req.user!;

    const isEmpty = Object.keys(req.body).length === 0;

    if (isEmpty) {
      return sentResponse(res, {
        statusCode: 400,
        success: false,
        message: "Request body cannot be empty",
      });
    }

    const result = await eventService.updateEventIntoDB(
      req.body,
      Number(id),
      Number(userId),
    );

    sentResponse(res, {
      statusCode: 200,
      success: true,
      message: "Event Update successfully",
      data: result,
    });
  } catch (error) {
    next(error);
  }
};

const deleteEvent = async (req: Request, res: Response, next: NextFunction) => {
  try {
    if (!req.user) {
      throw new AppError(404, "user not found in request");
    }
    const { id: userId } = req.user!;
    const { id } = req.params; // event id..
    const result = await eventService.deleteEventFromDB(
      Number(id),
      Number(userId),
    );

    sentResponse(res, {
      statusCode: 200,
      success: true,
      message: "Event Delete Successfully",
    });
  } catch (error) {
    next(error);
  }
};

export const eventController = {
  createEvent,
  getAllEvent,
  getSingleEvent,
  updateEvent,
  deleteEvent,
};
