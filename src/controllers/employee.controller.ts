import { Request, Response, NextFunction } from 'express';
import * as employeeService from '../services/employee.service';
import { successResponse, createdResponse, buildPaginationMeta, parsePaginationParams } from '../utils/response';
import { Messages } from '../constants/messages';

export async function getEmployees(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const { page, limit } = parsePaginationParams(req.query as Record<string, unknown>);
    const { data, total } = await employeeService.getEmployees(req.payload!, req.query as Record<string, string>, page, limit);
    successResponse(res, data, Messages.EMPLOYEE_FETCHED, 200, buildPaginationMeta(total, page, limit));
  } catch (err) { next(err); }
}

export async function addEmployee(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const data = await employeeService.addEmployee(req.payload!, req.body);
    createdResponse(res, data, Messages.EMPLOYEE_CREATED);
  } catch (err) { next(err); }
}

export async function updateEmployee(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    await employeeService.updateEmployee(req.params.employeeId, req.body);
    successResponse(res, {}, Messages.EMPLOYEE_UPDATED);
  } catch (err) { next(err); }
}

export async function updateEmployeeStatus(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    await employeeService.updateEmployeeStatus(req.params.employeeAuthId, req.body.status);
    successResponse(res, {}, 'Status updated');
  } catch (err) { next(err); }
}

export async function deleteEmployee(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    await employeeService.deleteEmployee(req.body.employeeAuthId);
    successResponse(res, {}, Messages.EMPLOYEE_DELETED);
  } catch (err) { next(err); }
}

export async function getAllUsers(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const data = await employeeService.getAllUsers(req.payload!);
    successResponse(res, data);
  } catch (err) { next(err); }
}
