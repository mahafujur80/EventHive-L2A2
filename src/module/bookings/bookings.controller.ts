
import { bookingService } from "./bookings.service";
import sentResponse from "../../utils/sentResponse";
import AppError from "../../utils/AppError";
import  { NextFunction, Request, Response } from "express";

const createBooking = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    if (!req.user) {
      throw new AppError(404, "user not found in request");
    }
    const { id: userId } = req.user!;
    const result = await bookingService.createBookingIntoDB(
      req.body,
      Number(userId),
    );

    sentResponse(res, {
      statusCode: 201,
      success: true,
      message: "Booking Success",
      data: result,
    });
  } catch (error) {
    next(error);
  }
};

const getBooking = async (req: Request, res: Response, next: NextFunction) => {
  try {
    if (!req.user) {
      throw new AppError(404, "user not found in request");
    }

    const { id: userId } = req.user!;
    const result = await bookingService.getMyEventFromDB(Number(userId));

    sentResponse(res, {
      statusCode: 200,
      success: true,
      message: "Booking  Retrieved successfully",
      data: result,
    });
  } catch (error) {
    next(error);
  }
};

const cancelBooking = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const { id: bookingId } = req.params;
    if (!req.user) {
      throw new AppError(404, "user not found in request");
    }
    const { id: userId } = req.user!;

    const result = await bookingService.cancelBookingIntoDB(
      Number(bookingId),
      Number(userId),
    );

    sentResponse(res, {
      statusCode: 200,
      success: true,
      message: "Cancel Successful",
      data:result
    });
  } catch (error) {
    next(error);
  }
};

export const bookingController = {
  createBooking,
  getBooking,
  cancelBooking,
};
