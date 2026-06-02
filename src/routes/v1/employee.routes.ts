import { Router } from 'express';
import * as ctrl from '../../controllers/employee.controller';
import { requireAuth, requireRole } from '../../middlewares/auth.middleware';
import { UserRole } from '../../constants/roles';
import { asyncHandler } from '../../utils/async-handler';

const router = Router();
router.use(requireAuth);

router.get('/', asyncHandler(ctrl.getEmployees));
router.post('/', requireRole(UserRole.ADMIN, UserRole.ORGANIZATION), asyncHandler(ctrl.addEmployee));
router.put('/:employeeId', requireRole(UserRole.ADMIN, UserRole.ORGANIZATION), asyncHandler(ctrl.updateEmployee));
router.put('/update-status/:employeeAuthId', requireRole(UserRole.ADMIN, UserRole.ORGANIZATION), asyncHandler(ctrl.updateEmployeeStatus));
router.delete('/', requireRole(UserRole.ADMIN, UserRole.ORGANIZATION), asyncHandler(ctrl.deleteEmployee));
router.get('/users', asyncHandler(ctrl.getAllUsers));

export { router as employeeRouter };
