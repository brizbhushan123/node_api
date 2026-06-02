/**
 * @openapi
 * tags:
 *   name: Todos
 *   description: To-do task management endpoints
 */

/**
 * @openapi
 * /todo:
 *   get:
 *     tags: [Todos]
 *     summary: Get all to-dos for the authenticated user
 *     responses:
 *       200: { description: List of to-dos }
 *       401: { $ref: '#/components/responses/UnauthorizedError' }
 *   post:
 *     tags: [Todos]
 *     summary: Create a new to-do
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [title]
 *             properties:
 *               title: { type: string }
 *               description: { type: string }
 *               dueDate: { type: string, format: date }
 *     responses:
 *       201: { description: To-do created }
 *       401: { $ref: '#/components/responses/UnauthorizedError' }
 *   put:
 *     tags: [Todos]
 *     summary: Update a to-do
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [todoId]
 *             properties:
 *               todoId: { type: string }
 *               title: { type: string }
 *               description: { type: string }
 *               dueDate: { type: string, format: date }
 *     responses:
 *       200: { description: To-do updated }
 *       401: { $ref: '#/components/responses/UnauthorizedError' }
 *   delete:
 *     tags: [Todos]
 *     summary: Delete a to-do
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [todoId]
 *             properties:
 *               todoId: { type: string }
 *     responses:
 *       200: { description: To-do deleted }
 *       401: { $ref: '#/components/responses/UnauthorizedError' }
 */

/**
 * @openapi
 * /todo/update-status:
 *   put:
 *     tags: [Todos]
 *     summary: Toggle the completion status of a to-do
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [todoId, status]
 *             properties:
 *               todoId: { type: string }
 *               status: { type: string, enum: [pending, completed] }
 *     responses:
 *       200: { description: Status updated }
 *       401: { $ref: '#/components/responses/UnauthorizedError' }
 */

export {};
