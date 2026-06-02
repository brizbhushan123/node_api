import swaggerJsdoc from 'swagger-jsdoc';
import { env } from './env';

const options: swaggerJsdoc.Options = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: '2iAgency API',
      version: '1.0.0',
      description: 'Enterprise threat assessment and case management API',
      contact: { name: '2iAgency Engineering', email: 'support@incursus.co' },
      license: { name: 'MIT' },
    },
    servers: [
      { url: `${env.API_URL}api/${env.API_VERSION}`, description: 'Current environment' },
    ],
    components: {
      securitySchemes: {
        bearerAuth: {
          type: 'http',
          scheme: 'bearer',
          bearerFormat: 'JWT',
          description: 'Enter: jwt <token>',
        },
      },
      responses: {
        UnauthorizedError: {
          description: 'Access token missing or invalid',
          content: {
            'application/json': {
              schema: {
                type: 'object',
                properties: {
                  status: { type: 'boolean', example: false },
                  message: { type: 'string', example: 'Unauthorized' },
                },
              },
            },
          },
        },
        NotFoundError: {
          description: 'Resource not found',
          content: {
            'application/json': {
              schema: {
                type: 'object',
                properties: {
                  status: { type: 'boolean', example: false },
                  message: { type: 'string', example: 'Resource not found' },
                },
              },
            },
          },
        },
      },
    },
    security: [{ bearerAuth: [] }],
  },
  apis: ['./src/docs/**/*.ts'],
};

export const swaggerSpec = swaggerJsdoc(options);
