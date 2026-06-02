/**
 * @openapi
 * tags:
 *   name: Notifications
 *   description: Notification management endpoints
 */

/**
 * @openapi
 * /notification:
 *   get:
 *     tags: [Notifications]
 *     summary: Get the latest 50 notifications for the authenticated user
 *     responses:
 *       200: { description: List of notifications }
 *       401: { $ref: '#/components/responses/UnauthorizedError' }
 */

/**
 * @openapi
 * /notification/mark-read:
 *   put:
 *     tags: [Notifications]
 *     summary: Mark all notifications as read
 *     responses:
 *       200: { description: Notifications marked as read }
 *       401: { $ref: '#/components/responses/UnauthorizedError' }
 */

export {};
