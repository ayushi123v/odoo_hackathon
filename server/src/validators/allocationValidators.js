import Joi from "joi";

export const validateAllocation = (data) =>
  Joi.object({
    assetId: Joi.string().required(),
    userId: Joi.string().optional(),
    departmentId: Joi.string().optional(),
    expectedReturnDate: Joi.date().iso().min("now").optional(),
    notes: Joi.string().max(500).optional(),
  })
    .or("userId", "departmentId") // At least one must be present
    .validate(data);

export const validateReturn = (data) =>
  Joi.object({
    conditionOnReturn: Joi.string()
      .valid("NEW", "GOOD", "FAIR", "POOR", "DAMAGED")
      .required(),
    returnNotes: Joi.string().max(500).optional(),
  }).validate(data);

export const validateTransferAction = (data) =>
  Joi.object({
    action: Joi.string().valid("APPROVE", "REJECT").required(),
    rejectionNote: Joi.string().max(500).when("action", {
      is: "REJECT",
      then: Joi.required(),
      otherwise: Joi.optional(),
    }),
  }).validate(data);