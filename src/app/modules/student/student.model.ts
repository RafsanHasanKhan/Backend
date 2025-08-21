import { model, Schema } from 'mongoose';
import bcrypt from 'bcrypt';
import {
  StudentModel,
  TGuardian,
  TLocalGuardian,
  TStudent,
  TUserName,
} from './student.interface';
import config from '../../config';

/**
 * UserName Schema
 * =================
 * Student-এর নামের জন্য। trim, length এবং required validation সহ।
 */
const userNameSchema = new Schema<TUserName>({
  firstName: {
    type: String,
    trim: true,
    required: [true, 'First name is required'],
    minlength: [2, 'First name must be at least 2 characters'],
    maxlength: [50, 'First name cannot exceed 50 characters'],
  },
  middleName: {
    type: String,
    trim: true,
    maxlength: [50, 'Middle name cannot exceed 50 characters'],
  },
  lastName: {
    type: String,
    trim: true,
    required: [true, 'Last name is required'],
    minlength: [2, 'Last name must be at least 2 characters'],
    maxlength: [50, 'Last name cannot exceed 50 characters'],
  },
});

/**
 * Guardian Schema
 * =================
 * Father এবং Mother তথ্য। সব String-এ trim + length + required validation।
 */
const GuardianSchema = new Schema<TGuardian>({
  fatherName: {
    type: String,
    trim: true,
    required: [true, 'Father name is required'],
    minlength: 2,
    maxlength: 50,
  },
  fatherOccupation: {
    type: String,
    trim: true,
    required: [true, 'Father occupation is required'],
    minlength: 2,
    maxlength: 50,
  },
  fatherContactNo: {
    type: String,
    trim: true,
    required: [true, 'Father contact number is required'],
    minlength: 10,
    maxlength: 15,
  },
  motherName: {
    type: String,
    trim: true,
    required: [true, 'Mother name is required'],
    minlength: 2,
    maxlength: 50,
  },
  motherOccupation: {
    type: String,
    trim: true,
    required: [true, 'Mother occupation is required'],
    minlength: 2,
    maxlength: 50,
  },
  motherContactNo: {
    type: String,
    trim: true,
    required: [true, 'Mother contact number is required'],
    minlength: 10,
    maxlength: 15,
  },
});

/**
 * LocalGuardian Schema
 * ====================
 * Local Guardian তথ্য। সব String-এ trim + length + required।
 */
const LocalGuardianSchema = new Schema<TLocalGuardian>({
  name: {
    type: String,
    trim: true,
    required: [true, 'Local guardian name is required'],
    minlength: 2,
    maxlength: 50,
  },
  occupation: {
    type: String,
    trim: true,
    required: [true, 'Local guardian occupation is required'],
    minlength: 2,
    maxlength: 50,
  },
  contactNo: {
    type: String,
    trim: true,
    required: [true, 'Local guardian contact number is required'],
    minlength: 10,
    maxlength: 15,
  },
  address: {
    type: String,
    trim: true,
    required: [true, 'Local guardian address is required'],
    minlength: 5,
    maxlength: 100,
  },
});

/**
 * Student Schema
 * ====================
 * মূল Student Schema। সব ফিল্ড trim + validation + nested schema সহ।
 */
const studentSchema = new Schema<TStudent, StudentModel>(
  {
    id: {
      type: String,
      trim: true,
      required: [true, 'Student ID is required'],
      unique: true,
      minlength: 3,
      maxlength: 20,
    },
    user: {
      type: Schema.Types.ObjectId,
      required: [true, 'User ID is required'],
      unique: true,
      ref: 'User',
    },
    name: {
      type: userNameSchema,
      required: [true, 'Student name is required'],
    },
    gender: {
      type: String,
      trim: true,
      enum: {
        values: ['male', 'female'],
        message: 'Gender must be either "male" or "female"',
      },
      required: [true, 'Gender is required'],
    },
    dateOfBirth: {
      type: String,
      trim: true,
      required: [true, 'Date of birth is required'],
    },
    email: {
      type: String,
      trim: true,
      required: [true, 'Email is required'],
      unique: true,
      maxlength: 50,
    },
    contactNo: {
      type: String,
      trim: true,
      required: [true, 'Contact number is required'],
      minlength: 10,
      maxlength: 15,
    },
    bloodGroup: {
      type: String,
      trim: true,
      enum: {
        values: ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'],
        message: 'Blood group must be one of: A+, A-, B+, B-, AB+, AB-, O+, O-',
      },
      required: [true, 'Blood group is required'],
    },
    presentAddress: {
      type: String,
      trim: true,
      required: [true, 'Present address is required'],
      minlength: 5,
      maxlength: 100,
    },
    permanentAddress: {
      type: String,
      trim: true,
      required: [true, 'Permanent address is required'],
      minlength: 5,
      maxlength: 100,
    },
    guardian: {
      type: GuardianSchema,
      required: [true, 'Guardian information is required'],
    },
    localGuardian: {
      type: LocalGuardianSchema,
      required: [true, 'Local guardian information is required'],
    },
    isDeleted: {
      type: Boolean,
      default: false,
    },
  },
  {
    timestamps: true,
    toJSON: {
      virtuals: true,
    },
  },
);

// virtual
studentSchema.virtual('fullName').get(function () {
  return `${this.name.firstName} ${this.name.middleName} ${this.name.lastName}`;
});

// query middleware
studentSchema.pre('find', function (next) {
  console.log(this);
  next();
});

// creating a custom static method

studentSchema.statics.isUserExists = async function (id: string) {
  const existingUser = await Student.findOne({ id });
  return existingUser;
};

// query middleware

/**
 * StudentModel
 * ====================
 * Explicit collection name: 'students'
 * এখন কোনো test বা অন্য ডিফল্ট collection তৈরি হবে না।
 */

// creating a custom instance
// studentSchema.methods.isUserExits = async function (id: string) {
//   const existingUser = await Student.findOne({ id });
//   return existingUser;
// };

export const Student = model<TStudent, StudentModel>('Student', studentSchema);
