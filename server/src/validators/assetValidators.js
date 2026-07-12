import Joi from "joi";

export const validateAssetRegistration = (data) =>
  Joi.object({
    name: Joi.string().min(2).max(200).trim().required(),
    categoryId: Joi.string().required(),
    serialNumber: Joi.string().max(100).optional(),
    acquisitionDate: Joi.date().iso().optional(),
    acquisitionCost: Joi.number().positive().optional(),
    condition: Joi.string()
      .valid("NEW", "GOOD", "FAIR", "POOR", "DAMAGED")
      .default("NEW"),
    location: Joi.string().max(200).optional(),
    isBookable: Joi.boolean().default(false),
    photoUrl: Joi.string().uri().optional(),
    documentUrls: Joi.array().items(Joi.string().uri()).optional(),
    customFieldData: Joi.object().optional(),
    notes: Joi.string().max(500).optional(),
  }).validate(data);

export const validateAssetUpdate = (data) =>
  Joi.object({
    name: Joi.string().min(2).max(200).optional(),
    condition: Joi.string()
      .valid("NEW", "GOOD", "FAIR", "POOR", "DAMAGED")
      .optional(),
    location: Joi.string().max(200).optional(),
    isBookable: Joi.boolean().optional(),
    photoUrl: Joi.string().uri().optional(),
    notes: Joi.string().max(500).optional(),
    status: Joi.string()
      .valid(
        "AVAILABLE",
        "ALLOCATED",
        "RESERVED",
        "UNDER_MAINTENANCE",
        "LOST",
        "RETIRED",
        "DISPOSED"
      )
      .optional(),
  }).validate(data);