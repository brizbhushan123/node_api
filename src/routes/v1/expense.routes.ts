import { Router } from 'express';
import * as ctrl from '../../controllers/expense.controller';
import { requireAuth } from '../../middlewares/auth.middleware';
import { expenseUpload } from '../../config/multer';
import { asyncHandler } from '../../utils/async-handler';

const router = Router();
router.use(requireAuth);

router.get('/', asyncHandler(ctrl.getExpenses));
router.post('/', expenseUpload.array('files', 5), asyncHandler(ctrl.addExpense));
router.post('/change-status', asyncHandler(ctrl.changeExpenseStatus));
router.delete('/', asyncHandler(ctrl.deleteExpense));

export { router as expenseRouter };
