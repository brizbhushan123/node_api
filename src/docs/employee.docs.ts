/**
 * @openapi
 * tags:
 *   name: Employees
 *   description: Employee management endpoints
 */

/**
 * @openapi
 * /employee:
 *   get:
 *     tags: [Employees]
 *     summary: Get all employees in the organisation
 *     responses:
 *       200: { description: List of employees }
 *       401: { $ref: '#/components/responses/UnauthorizedError' }
 *   post:
 *     tags: [Employees]
 *     summary: Add a new employee (admin or organisation only)
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [firstName, email, password]
 *             properties:
 *               firstName: { type: string }
 *               lastName: { type: string }
 *               email: { type: string, format: email }
 *               password: { type: string, minLength: 6 }
 *     responses:
 *       201: { description: Employee added }
 *       401: { $ref: '#/components/responses/UnauthorizedError' }
 *       403: { description: Insufficient permissions }
 *   delete:
 *     tags: [Employees]
 *     summary: Delete an employee (admin or organisation only)
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [employeeAuthId]
 *             properties:
 *               employeeAuthId: { type: string }
 *     responses:
 *       200: { description: Employee deleted }
 *       401: { $ref: '#/components/responses/UnauthorizedError' }
 *       403: { description: Insufficient permissions }
 */

/**
 * @openapi
 * /employee/{employeeId}:
 *   put:
 *     tags: [Employees]
 *     summary: Update employee details (admin or organisation only)
 *     parameters:
 *       - in: path
 *         name: employeeId
 *         required: true
 *         schema: { type: string }
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               firstName: { type: string }
 *               lastName: { type: string }
 *     responses:
 *       200: { description: Employee updated }
 *       401: { $ref: '#/components/responses/UnauthorizedError' }
 *       403: { description: Insufficient permissions }
 */

/**
 * @openapi
 * /employee/update-status/{employeeAuthId}:
 *   put:
 *     tags: [Employees]
 *     summary: Update employee account status (admin or organisation only)
 *     parameters:
 *       - in: path
 *         name: employeeAuthId
 *         required: true
 *         schema: { type: string }
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [status]
 *             properties:
 *               status: { type: number, enum: [0, 1, 2] }
 *     responses:
 *       200: { description: Status updated }
 *       401: { $ref: '#/components/responses/UnauthorizedError' }
 *       403: { description: Insufficient permissions }
 */

/**
 * @openapi
 * /employee/users:
 *   get:
 *     tags: [Employees]
 *     summary: Get all users in the system
 *     responses:
 *       200: { description: List of users }
 *       401: { $ref: '#/components/responses/UnauthorizedError' }
 */

export {};
