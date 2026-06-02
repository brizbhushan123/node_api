/**
 * @openapi
 * tags:
 *   name: Cases
 *   description: Case management endpoints
 */

/**
 * @openapi
 * /cases:
 *   get:
 *     tags: [Cases]
 *     summary: Get all cases for the authenticated user or organisation
 *     responses:
 *       200: { description: List of cases }
 *       401: { $ref: '#/components/responses/UnauthorizedError' }
 *   post:
 *     tags: [Cases]
 *     summary: Create a new case
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [title, categoryId]
 *             properties:
 *               title: { type: string }
 *               categoryId: { type: string }
 *               description: { type: string }
 *               threatTypeId: { type: string }
 *     responses:
 *       201: { description: Case created }
 *       401: { $ref: '#/components/responses/UnauthorizedError' }
 *       403: { description: Active subscription required }
 */

/**
 * @openapi
 * /cases/withdraw-registered-cases:
 *   post:
 *     tags: [Cases]
 *     summary: Withdraw a registered case
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [caseId]
 *             properties:
 *               caseId: { type: string }
 *     responses:
 *       200: { description: Case withdrawn }
 *       401: { $ref: '#/components/responses/UnauthorizedError' }
 */

/**
 * @openapi
 * /cases/registered-cases-draft:
 *   post:
 *     tags: [Cases]
 *     summary: Move a case to draft status
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [caseId]
 *             properties:
 *               caseId: { type: string }
 *     responses:
 *       200: { description: Case moved to draft }
 *       401: { $ref: '#/components/responses/UnauthorizedError' }
 */

/**
 * @openapi
 * /cases/assign-company-user:
 *   post:
 *     tags: [Cases]
 *     summary: Assign a company user to a case
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [caseId, companyUserId]
 *             properties:
 *               caseId: { type: string }
 *               companyUserId: { type: string }
 *     responses:
 *       200: { description: User assigned }
 *       401: { $ref: '#/components/responses/UnauthorizedError' }
 */

/**
 * @openapi
 * /cases/add-notes:
 *   post:
 *     tags: [Cases]
 *     summary: Add notes and attachments to a case
 *     requestBody:
 *       required: true
 *       content:
 *         multipart/form-data:
 *           schema:
 *             type: object
 *             required: [caseId, note]
 *             properties:
 *               caseId: { type: string }
 *               note: { type: string }
 *               files:
 *                 type: array
 *                 items: { type: string, format: binary }
 *     responses:
 *       200: { description: Notes added }
 *       401: { $ref: '#/components/responses/UnauthorizedError' }
 */

/**
 * @openapi
 * /cases/actors/add-instigator:
 *   post:
 *     tags: [Cases]
 *     summary: Add an instigator actor to a case
 *     requestBody:
 *       required: true
 *       content:
 *         multipart/form-data:
 *           schema:
 *             type: object
 *             required: [caseId]
 *             properties:
 *               caseId: { type: string }
 *               name: { type: string }
 *               files:
 *                 type: array
 *                 items: { type: string, format: binary }
 *     responses:
 *       200: { description: Instigator added }
 *       401: { $ref: '#/components/responses/UnauthorizedError' }
 */

/**
 * @openapi
 * /cases/actors/add-victim:
 *   post:
 *     tags: [Cases]
 *     summary: Add a victim actor to a case
 *     requestBody:
 *       required: true
 *       content:
 *         multipart/form-data:
 *           schema:
 *             type: object
 *             required: [caseId]
 *             properties:
 *               caseId: { type: string }
 *               name: { type: string }
 *               files:
 *                 type: array
 *                 items: { type: string, format: binary }
 *     responses:
 *       200: { description: Victim added }
 *       401: { $ref: '#/components/responses/UnauthorizedError' }
 */

export {};
