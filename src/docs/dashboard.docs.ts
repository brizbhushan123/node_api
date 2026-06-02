/**
 * @openapi
 * tags:
 *   name: Dashboard
 *   description: Dashboard statistics endpoints
 */

/**
 * @openapi
 * /dashboard:
 *   get:
 *     tags: [Dashboard]
 *     summary: Get statistics for the authenticated user
 *     responses:
 *       200: { description: User statistics }
 *       401: { $ref: '#/components/responses/UnauthorizedError' }
 */

/**
 * @openapi
 * /dashboard/admin-stats:
 *   get:
 *     tags: [Dashboard]
 *     summary: Get platform-wide statistics (admin only)
 *     responses:
 *       200: { description: Admin statistics }
 *       401: { $ref: '#/components/responses/UnauthorizedError' }
 *       403: { description: Admin access required }
 */

/**
 * @openapi
 * /dashboard/case-stats:
 *   get:
 *     tags: [Dashboard]
 *     summary: Get case statistics for the authenticated user
 *     responses:
 *       200: { description: Case statistics }
 *       401: { $ref: '#/components/responses/UnauthorizedError' }
 */

export {};
