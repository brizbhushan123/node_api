/**
 * @openapi
 * tags:
 *   name: Mileage
 *   description: Mileage tracking endpoints
 */

/**
 * @openapi
 * /mileage:
 *   get:
 *     tags: [Mileage]
 *     summary: Get all mileage records for the authenticated user
 *     responses:
 *       200: { description: List of mileage records }
 *       401: { $ref: '#/components/responses/UnauthorizedError' }
 *   post:
 *     tags: [Mileage]
 *     summary: Add a new mileage record
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [distance, date]
 *             properties:
 *               distance: { type: number }
 *               date: { type: string, format: date }
 *               description: { type: string }
 *               startLocation: { type: string }
 *               endLocation: { type: string }
 *     responses:
 *       201: { description: Mileage record added }
 *       401: { $ref: '#/components/responses/UnauthorizedError' }
 *   put:
 *     tags: [Mileage]
 *     summary: Update a mileage record
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [mileageId]
 *             properties:
 *               mileageId: { type: string }
 *               distance: { type: number }
 *               date: { type: string, format: date }
 *               description: { type: string }
 *     responses:
 *       200: { description: Mileage record updated }
 *       401: { $ref: '#/components/responses/UnauthorizedError' }
 *   delete:
 *     tags: [Mileage]
 *     summary: Delete a mileage record
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [mileageId]
 *             properties:
 *               mileageId: { type: string }
 *     responses:
 *       200: { description: Mileage record deleted }
 *       401: { $ref: '#/components/responses/UnauthorizedError' }
 */

/**
 * @openapi
 * /mileage/change-status:
 *   post:
 *     tags: [Mileage]
 *     summary: Change the approval status of a mileage record
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [mileageId, status]
 *             properties:
 *               mileageId: { type: string }
 *               status: { type: string, enum: [pending, approved, rejected] }
 *     responses:
 *       200: { description: Status updated }
 *       401: { $ref: '#/components/responses/UnauthorizedError' }
 */

export {};
