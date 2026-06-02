import { Router } from 'express';
import * as ctrl from '../../controllers/todo.controller';
import { requireAuth } from '../../middlewares/auth.middleware';
import { asyncHandler } from '../../utils/async-handler';

const router = Router();
router.use(requireAuth);

router.get('/', asyncHandler(ctrl.getTodos));
router.post('/', asyncHandler(ctrl.addTodo));
router.put('/', asyncHandler(ctrl.updateTodo));
router.put('/update-status', asyncHandler(ctrl.changeTodoStatus));
router.delete('/', asyncHandler(ctrl.deleteTodo));

export { router as todoRouter };
