import Joi from "joi";

const passwordSchema = Joi.string()
  .min(8)
  .max(72)                   // bcrypt max input length
  .pattern(/[A-Z]/, "uppercase")
  .pattern(/[a-z]/, "lowercase")
  .pattern(/[0-9]/, "number")
  .pattern(/[^A-Za-z0-9]/, "special character")
  .required()
  .messages({
    "string.pattern.name":
      "Password must contain at least one {#name}",
    "string.min": "Password must be at least 8 characters",
  });

export const validateSignup = (data) =>
  Joi.object({
    name: Joi.string().min(2).max(100).trim().required(),
    email: Joi.string().email().lowercase().trim().required(),
    password: passwordSchema,
    phone: Joi.string().pattern(/^\+?[\d\s\-().]{7,20}$/).optional(),
  }).validate(data, { abortEarly: false });

export const validateLogin = (data) =>
  Joi.object({
    email: Joi.string().email().lowercase().trim().required(),
    password: Joi.string().required(),
  }).validate(data);

export const validateForgotPassword = (data) =>
  Joi.object({
    email: Joi.string().email().lowercase().trim().required(),
  }).validate(data);

export const validateResetPassword = (data) =>
  Joi.object({
    token: Joi.string().hex().length(64).required(),
    password: passwordSchema,
  }).validate(data);