import { NextFunction, Request, Response } from 'express';
import HttpStatus from 'http-status';

const globalErrorHandler = (
  err: any,
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  // err.statusCode থাকলে সেটা নেবে, নাহলে 500 ধরবে
  const statusCode =
    typeof err.statusCode === 'number'
      ? err.statusCode
      : HttpStatus.INTERNAL_SERVER_ERROR;

  // message থাকলে নেবে, না থাকলে ডিফল্ট message
  const message = err.message || 'Something went wrong';

  return res.status(statusCode).json({
    success: false,
    message,
    // development এ চাইলে full error পাঠাও
    error: err,
  });
};

export default globalErrorHandler;
