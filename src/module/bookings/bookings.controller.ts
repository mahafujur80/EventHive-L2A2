import { NextFunction, Request, Response } from "express";
import { bookingService } from "./bookings.service";
import sentResponse from "../../utils/sentResponse";

const createBooking = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const result = await bookingService.createBookingIntoDB(req.body);

    sentResponse(res, {
      statusCode: 201,
      success: true,
      message: "Booking Success",
      data: result,
    });
  } catch (error) {
    next(error)
  }
};

export const bookingController = {
  createBooking,
};
