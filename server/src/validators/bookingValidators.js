import Joi from "joi";

export const validateBooking = (data) =>
  Joi.object({
    assetId: Joi.string().required(),
    startTime: Joi.date().iso().min("now").required(),
    endTime: Joi.date().iso().greater(Joi.ref("startTime")).required(),
    title: Joi.string().max(200).optional(),
    purpose: Joi.string().max(500).optional(),
  }).validate(data);

export const validateBookingAction = (data) =>
  Joi.object({
    cancelReason: Joi.string().max(500).optional(),
  }).validate(data);