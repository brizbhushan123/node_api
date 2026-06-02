import { Router } from 'express';
import { authRouter } from './auth.routes';
import { profileRouter } from './profile.routes';
import { caseRouter } from './case.routes';
import { employeeRouter } from './employee.routes';
import { subscriptionRouter } from './subscription.routes';
import { dashboardRouter } from './dashboard.routes';
import { expenseRouter } from './expense.routes';
import { mileageRouter } from './mileage.routes';
import { todoRouter } from './todo.routes';
import { categoryRouter } from './category.routes';
import { notificationRouter } from './notification.routes';
import { commonRouter } from './common.routes';

const router = Router();

router.use('/auth', authRouter);
router.use('/profile', profileRouter);
router.use('/cases', caseRouter);
router.use('/employee', employeeRouter);
router.use('/subscription', subscriptionRouter);
router.use('/dashboard', dashboardRouter);
router.use('/expense', expenseRouter);
router.use('/mileage', mileageRouter);
router.use('/todo', todoRouter);
router.use('/catalog', categoryRouter);
router.use('/notification', notificationRouter);
router.use('/common', commonRouter);

export { router as v1Router };
