/**
 * @openapi
 * tags:
 *   name: Expenses
 *   description: Expense tracking endpoints
 */

/**
 * @openapi
 * /expense:
 *   get:
 *     tags: [Expenses]
 *     summary: Get all expenses for the authenticated user
 *     responses:
 *       200: { description: List of expenses }
 *       401: { $ref: '#/components/responses/UnauthorizedError' }
 *   post:
 *     tags: [Expenses]
 *     summary: Add a new expense with optional file attachments
 *     requestBody:
 *       required: true
 *       content:
 *         multipart/form-data:
 *           schema:
 *             type: object
 *             required: [amount, description]
 *             properties:
 *               amount: { type: number }
 *               description: { type: string }
 *               date: { type: string, format: date }
 *               files:
 *                 type: array
 *                 items: { type: string, format: binary }
 *     responses:
 *       201: { description: Expense added }
 *       401: { $ref: '#/components/responses/UnauthorizedError' }
 *   delete:
 *     tags: [Expenses]
 *     summary: Delete an expense
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [expenseId]
 *             properties:
 *               expenseId: { type: string }
 *     responses:
 *       200: { description: Expense deleted }
 *       401: { $ref: '#/components/responses/UnauthorizedError' }
 */

/**
 * @openapi
 * /expense/change-status:
 *   post:
 *     tags: [Expenses]
 *     summary: Change the status of an expense
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [expenseId, status]
 *             properties:
 *               expenseId: { type: string }
 *               status: { type: string, enum: [pending, approved, rejected] }
 *     responses:
 *       200: { description: Expense status updated }
 *       401: { $ref: '#/components/responses/UnauthorizedError' }
 */

export {};
