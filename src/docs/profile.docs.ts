/**
 * @openapi
 * tags:
 *   name: Profile
 *   description: User profile endpoints
 */

/**
 * @openapi
 * /profile:
 *   get:
 *     tags: [Profile]
 *     summary: Get the authenticated user's profile
 *     responses:
 *       200: { description: User profile }
 *       401: { $ref: '#/components/responses/UnauthorizedError' }
 *   put:
 *     tags: [Profile]
 *     summary: Update the authenticated user's profile
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               firstName: { type: string }
 *               lastName: { type: string }
 *               organizationName: { type: string }
 *               organizationRole: { type: string }
 *               address: { type: string }
 *               city: { type: string }
 *               state: { type: string }
 *               country: { type: string }
 *               postalCode: { type: string }
 *               phoneNumber: { type: string }
 *               gender: { type: string }
 *               dob: { type: string }
 *     responses:
 *       200: { description: Profile updated }
 *       401: { $ref: '#/components/responses/UnauthorizedError' }
 *   delete:
 *     tags: [Profile]
 *     summary: Delete the authenticated user's account
 *     responses:
 *       200: { description: Account deleted }
 *       401: { $ref: '#/components/responses/UnauthorizedError' }
 */

/**
 * @openapi
 * /profile/device-token:
 *   put:
 *     tags: [Profile]
 *     summary: Update the push notification device token
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [deviceToken]
 *             properties:
 *               deviceToken: { type: string }
 *     responses:
 *       200: { description: Device token updated }
 *       401: { $ref: '#/components/responses/UnauthorizedError' }
 */

/**
 * @openapi
 * /profile/picture:
 *   put:
 *     tags: [Profile]
 *     summary: Upload or replace profile picture
 *     requestBody:
 *       required: true
 *       content:
 *         multipart/form-data:
 *           schema:
 *             type: object
 *             required: [profileImage]
 *             properties:
 *               profileImage: { type: string, format: binary }
 *     responses:
 *       200: { description: Profile picture updated }
 *       401: { $ref: '#/components/responses/UnauthorizedError' }
 */

/**
 * @openapi
 * /profile/logout:
 *   get:
 *     tags: [Profile]
 *     summary: Invalidate the current session token
 *     responses:
 *       200: { description: Logged out successfully }
 *       401: { $ref: '#/components/responses/UnauthorizedError' }
 */

/**
 * @openapi
 * /profile/subscription-info:
 *   get:
 *     tags: [Profile]
 *     summary: Get the authenticated user's active subscription details
 *     responses:
 *       200: { description: Subscription information }
 *       401: { $ref: '#/components/responses/UnauthorizedError' }
 */

export {};
