import { z } from 'zod';

/** ---------- Helpers ---------- */
const phoneRegex = /^[0-9+\-() ]+$/;
const dateISORegex = /^\d{4}-\d{2}-\d{2}$/;
const trimmed = z.string().trim();

/** ---------- Enums ---------- */
export const genderEnum = z.enum(['male', 'female']);
export const bloodGroupEnum = z.enum([
  'A+',
  'A-',
  'B+',
  'B-',
  'AB+',
  'AB-',
  'O+',
  'O-',
]);
export const isActiveEnum = z.enum(['active', 'block']);

/** ---------- Sub Validation Schemas ---------- */
export const userNameValidationSchema = z
  .object({
    firstName: trimmed
      .min(2, 'First name must be at least 2 characters')
      .max(50),
    middleName: trimmed.max(50).optional(),
    lastName: trimmed.min(2, 'Last name must be at least 2 characters').max(50),
  })
  .strict();

export const guardianValidationSchema = z
  .object({
    fatherName: trimmed.min(2).max(50),
    fatherOccupation: trimmed.min(2).max(50),
    fatherContactNo: trimmed
      .min(10)
      .max(15)
      .regex(phoneRegex, 'Invalid phone number'),
    motherName: trimmed.min(2).max(50),
    motherOccupation: trimmed.min(2).max(50),
    motherContactNo: trimmed
      .min(10)
      .max(15)
      .regex(phoneRegex, 'Invalid phone number'),
  })
  .strict();

export const localGuardianValidationSchema = z
  .object({
    name: trimmed.min(2).max(50),
    occupation: trimmed.min(2).max(50),
    contactNo: trimmed
      .min(10)
      .max(15)
      .regex(phoneRegex, 'Invalid phone number'),
    address: trimmed.min(5).max(100),
  })
  .strict();

/** ---------- Student Validation ---------- */
export const studentCreateValidationSchema = z
  .object({
    id: trimmed.min(3).max(20),
    password: z.string().min(3).max(20),
    name: userNameValidationSchema,
    gender: genderEnum,
    dateOfBirth: trimmed
      .regex(dateISORegex, 'Date must be in YYYY-MM-DD format')
      .optional(),
    email: trimmed.email('Invalid email').max(50),
    contactNo: trimmed
      .min(10)
      .max(15)
      .regex(phoneRegex, 'Invalid phone number'),
    bloodGroup: bloodGroupEnum.optional(),
    presentAddress: trimmed.min(5).max(100),
    permanentAddress: trimmed.min(5).max(100),
    guardian: guardianValidationSchema,
    localGuardian: localGuardianValidationSchema,
    profileImg: trimmed.optional(),
    isActive: isActiveEnum.default('active'),
    isDeleted: z.boolean(),
  })
  .strict();

/** ---------- Update Validation (Deep Partial) ---------- */
export default studentCreateValidationSchema;