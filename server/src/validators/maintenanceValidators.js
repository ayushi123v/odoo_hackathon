import Joi from "joi";

export const validateMaintenanceRequest = (data) =>
  Joi.object({
    assetId: Joi.string().required(),
    issueDescription: Joi.string().min(10).max(1000).required(),
    priority: Joi.string()
      .valid("LOW", "MEDIUM", "HIGH", "CRITICAL")
      .default("MEDIUM"),
    photoUrl: Joi.string().uri().optional(),
  }).validate(data);

export const validateMaintenanceAction = (data) =>
  Joi.object({
    action: Joi.string()
      .valid("APPROVE", "REJECT", "ASSIGN_TECHNICIAN", "START", "RESOLVE")
      .required(),
    technicianId: Joi.string().when("action", {
      is: "ASSIGN_TECHNICIAN",
      then: Joi.required(),
      otherwise: Joi.optional(),
    }),
    rejectionNote: Joi.string().max(500).when("action", {
      is: "REJECT",
      then: Joi.required(),
      otherwise: Joi.optional(),
    }),
    resolutionNote: Joi.string().max(500).when("action", {
      is: "RESOLVE",
      then: Joi.required(),
      otherwise: Joi.optional(),
    }),
    estimatedCost: Joi.number().positive().optional(),
  }).validate(data);