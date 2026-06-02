import { Request, Response, NextFunction } from 'express';
import * as expenseService from '../services/expense.service';
import { successResponse, createdResponse, buildPaginationMeta, parsePaginationParams } from '../utils/response';

export async function getExpenses(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const { page, limit } = parsePaginationParams(req.query as Record<string, unknown>);
    const { data, total } = await expenseService.getExpenses(req.payload!, page, limit);
    successResponse(res, data, 'Expenses fetched', 200, buildPaginationMeta(total, page, limit));
  } catch (err) { next(err); }
}

export async function addExpense(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const data = await expenseService.addExpense(req.payload!, req.body, req.files as Express.Multer.File[] ?? []);
    createdResponse(res, data, 'Expense added successfully');
  } catch (err) { next(err); }
}

export async function changeExpenseStatus(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const data = await expenseService.changeExpenseStatus(req.body.expenseId, req.body.status);
    successResponse(res, data, 'Expense status updated');
  } catch (err) { next(err); }
}

export async function deleteExpense(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    await expenseService.deleteExpense(req.body.expenseId);
    successResponse(res, {}, 'Expense deleted');
  } catch (err) { next(err); }
}
