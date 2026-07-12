import Joi from "joi";

export const validateDepartment = (data) =>
  Joi.object({
    name: Joi.string().min(2).max(100).trim().required(),
    description: Joi.string().max(500).optional(),
    parentId: Joi.string().optional(),
    headId: Joi.string().optional(),
    status: Joi.string().valid("ACTIVE", "INACTIVE").default("ACTIVE"),
  }).validate(data);

export const validateAssetCategory = (data) =>
  Joi.object({
    name: Joi.string().min(2).max(100).trim().required(),
    description: Joi.string().max(500).optional(),
    customFields: Joi.object().optional(),
  }).validate(data);

export const validatePromoteEmployee = (data) =>
  Joi.object({
    role: Joi.string()
      .valid("EMPLOYEE", "DEPARTMENT_HEAD", "ASSET_MANAGER")
      .required(),
    departmentId: Joi.string().optional(),
  }).validate(data);

export const validateUpdateEmployee = (data) =>
  Joi.object({
    name: Joi.string().min(2).max(100).optional(),
    phone: Joi.string().optional(),
    departmentId: Joi.string().optional(),
    status: Joi.string().valid("ACTIVE", "INACTIVE").optional(),
  }).validate(data);