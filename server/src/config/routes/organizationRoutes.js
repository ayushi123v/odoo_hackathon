import express from "express";
import {
  createDepartment,
  getDepartments,
  updateDepartment,
  createCategory,
  getCategories,
  updateCategory,
  getEmployees,
  getEmployeeById,
  promoteEmployee,
  updateEmployee,
} from "../controllers/organizationController.js";
import { authenticate } from "../middleware/authMiddleware.js";
import { requireRole, requireMinRole } from "../middleware/roleMiddleware.js";

const router = express.Router();
router.use(authenticate);

router.get("/departments", requireMinRole("DEPARTMENT_HEAD"), getDepartments);
router.post("/departments", requireRole("ADMIN"), createDepartment);
router.patch("/departments/:departmentId", requireRole("ADMIN"), updateDepartment);

router.get("/categories", getCategories);
router.post("/categories", requireRole("ADMIN"), createCategory);
router.patch("/categories/:categoryId", requireRole("ADMIN"), updateCategory);

router.get("/employees", requireMinRole("DEPARTMENT_HEAD"), getEmployees);
router.get("/employees/:employeeId", requireMinRole("DEPARTMENT_HEAD"), getEmployeeById);
router.patch("/employees/:employeeId", requireRole("ADMIN"), updateEmployee);
router.patch("/employees/:employeeId/promote", requireRole("ADMIN"), promoteEmployee);

export default router;