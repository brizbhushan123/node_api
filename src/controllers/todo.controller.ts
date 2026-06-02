import { Request, Response, NextFunction } from 'express';
import * as todoService from '../services/todo.service';
import { successResponse, createdResponse, buildPaginationMeta, parsePaginationParams } from '../utils/response';

export async function getTodos(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const { page, limit } = parsePaginationParams(req.query as Record<string, unknown>);
    const { data, total } = await todoService.getTodos(req.payload!, page, limit);
    successResponse(res, data, 'Todos fetched', 200, buildPaginationMeta(total, page, limit));
  } catch (err) { next(err); }
}

export async function addTodo(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const data = await todoService.addTodo(req.payload!, req.body);
    createdResponse(res, data, 'Todo created');
  } catch (err) { next(err); }
}

export async function updateTodo(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const data = await todoService.updateTodo(req.body.todoId, req.body);
    successResponse(res, data, 'Todo updated');
  } catch (err) { next(err); }
}

export async function changeTodoStatus(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const data = await todoService.changeTodoStatus(req.body.todoId, req.body.status);
    successResponse(res, data, 'Todo status updated');
  } catch (err) { next(err); }
}

export async function deleteTodo(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    await todoService.deleteTodo(req.body.todoId);
    successResponse(res, {}, 'Todo deleted');
  } catch (err) { next(err); }
}
