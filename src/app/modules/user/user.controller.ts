import { RequestHandler } from 'express';
import { UserServices } from './user.service';
import sendResponse from '../../utils/sendResponse';
import HttpStatus from 'http-status';

const createStudent : RequestHandler = async (
  req,
  res,
  next,
) => {
  try {
    const { password, student: studentData } = req.body;
    const result = await UserServices.createStudentIntoDB(
      password,
      studentData,
    );
    sendResponse(res, {
      statusCode: HttpStatus.OK,
      success: true,
      message: 'Student is created successfully',
      data: result,
     });
  } catch (err) {
    next(err);
  }
};

export const UserControllers = {
  createStudent,
};
