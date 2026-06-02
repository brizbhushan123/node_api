/**
 * @openapi
 * tags:
 *   name: Subscriptions
 *   description: Subscription plan management endpoints
 */

/**
 * @openapi
 * /subscription:
 *   get:
 *     tags: [Subscriptions]
 *     summary: Get all available subscription plans
 *     security: []
 *     responses:
 *       200: { description: List of subscription plans }
 *   post:
 *     tags: [Subscriptions]
 *     summary: Create a new subscription plan (admin only)
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [name, price, duration]
 *             properties:
 *               name: { type: string }
 *               price: { type: number }
 *               duration: { type: number, description: Duration in days }
 *               features: { type: array, items: { type: string } }
 *     responses:
 *       201: { description: Plan created }
 *       401: { $ref: '#/components/responses/UnauthorizedError' }
 *       403: { description: Admin access required }
 */

/**
 * @openapi
 * /subscription/{planId}:
 *   put:
 *     tags: [Subscriptions]
 *     summary: Update a subscription plan (admin only)
 *     parameters:
 *       - in: path
 *         name: planId
 *         required: true
 *         schema: { type: string }
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               name: { type: string }
 *               price: { type: number }
 *               duration: { type: number }
 *               features: { type: array, items: { type: string } }
 *     responses:
 *       200: { description: Plan updated }
 *       401: { $ref: '#/components/responses/UnauthorizedError' }
 *       403: { description: Admin access required }
 */

/**
 * @openapi
 * /subscription/update-status/{planId}:
 *   put:
 *     tags: [Subscriptions]
 *     summary: Toggle a plan's active/inactive status (admin only)
 *     parameters:
 *       - in: path
 *         name: planId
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
 *               status: { type: number, enum: [0, 1] }
 *     responses:
 *       200: { description: Plan status updated }
 *       401: { $ref: '#/components/responses/UnauthorizedError' }
 *       403: { description: Admin access required }
 */

/**
 * @openapi
 * /subscription/subscriber:
 *   get:
 *     tags: [Subscriptions]
 *     summary: Get all subscribers (admin only)
 *     responses:
 *       200: { description: List of subscribers }
 *       401: { $ref: '#/components/responses/UnauthorizedError' }
 *       403: { description: Admin access required }
 */

/**
 * @openapi
 * /subscription/buy:
 *   post:
 *     tags: [Subscriptions]
 *     summary: Purchase a subscription plan
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [planId, paymentMethodId]
 *             properties:
 *               planId: { type: string }
 *               paymentMethodId: { type: string }
 *     responses:
 *       200: { description: Subscription purchased }
 *       401: { $ref: '#/components/responses/UnauthorizedError' }
 */

/**
 * @openapi
 * /subscription/cancel:
 *   post:
 *     tags: [Subscriptions]
 *     summary: Cancel the active subscription
 *     responses:
 *       200: { description: Subscription cancelled }
 *       401: { $ref: '#/components/responses/UnauthorizedError' }
 */

export {};
