/**
 * @openapi
 * tags:
 *   - name: Categories
 *     description: Case category management
 *   - name: Threat Types
 *     description: Threat type management
 */

/**
 * @openapi
 * /catalog/categories:
 *   get:
 *     tags: [Categories]
 *     summary: Get all categories
 *     security: []
 *     responses:
 *       200: { description: List of categories }
 *   post:
 *     tags: [Categories]
 *     summary: Create a category (admin only)
 *     requestBody:
 *       required: true
 *       content:
 *         multipart/form-data:
 *           schema:
 *             type: object
 *             required: [name]
 *             properties:
 *               name: { type: string }
 *               image: { type: string, format: binary }
 *     responses:
 *       201: { description: Category created }
 *       401: { $ref: '#/components/responses/UnauthorizedError' }
 *       403: { description: Admin access required }
 *   put:
 *     tags: [Categories]
 *     summary: Update a category
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [categoryId]
 *             properties:
 *               categoryId: { type: string }
 *               name: { type: string }
 *     responses:
 *       200: { description: Category updated }
 *       401: { $ref: '#/components/responses/UnauthorizedError' }
 */

/**
 * @openapi
 * /catalog/categories/{categoryId}:
 *   delete:
 *     tags: [Categories]
 *     summary: Delete a category (admin only)
 *     parameters:
 *       - in: path
 *         name: categoryId
 *         required: true
 *         schema: { type: string }
 *     responses:
 *       200: { description: Category deleted }
 *       401: { $ref: '#/components/responses/UnauthorizedError' }
 *       403: { description: Admin access required }
 */

/**
 * @openapi
 * /catalog/threat-types:
 *   get:
 *     tags: [Threat Types]
 *     summary: Get all threat types
 *     security: []
 *     responses:
 *       200: { description: List of threat types }
 *   post:
 *     tags: [Threat Types]
 *     summary: Create a threat type (admin only)
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [name]
 *             properties:
 *               name: { type: string }
 *               categoryId: { type: string }
 *     responses:
 *       201: { description: Threat type created }
 *       401: { $ref: '#/components/responses/UnauthorizedError' }
 *       403: { description: Admin access required }
 *   put:
 *     tags: [Threat Types]
 *     summary: Update a threat type
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [threatId]
 *             properties:
 *               threatId: { type: string }
 *               name: { type: string }
 *     responses:
 *       200: { description: Threat type updated }
 *       401: { $ref: '#/components/responses/UnauthorizedError' }
 */

/**
 * @openapi
 * /catalog/threat-types/{threatId}:
 *   delete:
 *     tags: [Threat Types]
 *     summary: Delete a threat type (admin only)
 *     parameters:
 *       - in: path
 *         name: threatId
 *         required: true
 *         schema: { type: string }
 *     responses:
 *       200: { description: Threat type deleted }
 *       401: { $ref: '#/components/responses/UnauthorizedError' }
 *       403: { description: Admin access required }
 */

export {};
