/**
 * @openapi
 * tags:
 *   name: Common
 *   description: General purpose endpoints
 */

/**
 * @openapi
 * /common/contact-us:
 *   post:
 *     tags: [Common]
 *     summary: Send a contact us message
 *     security: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [name, email, message]
 *             properties:
 *               name: { type: string }
 *               email: { type: string, format: email }
 *               message: { type: string }
 *     responses:
 *       200: { description: Message sent successfully }
 *       400: { description: Validation error }
 *       429: { description: Too many requests }
 */

export {};
