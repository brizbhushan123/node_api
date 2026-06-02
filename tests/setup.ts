import dotenv from 'dotenv';
dotenv.config({ path: '.env.test' });

process.env.NODE_ENV = 'test';
process.env.MONGODB_URI = 'mongodb://localhost:27017/2iagency_test';
process.env.ACCESS_TOKEN_SECRET = 'test-access-secret-min-32-characters-long';
process.env.REFRESH_TOKEN_SECRET = 'test-refresh-secret-min-32-characters-long';
process.env.BEARER_TOKEN = 'test-bearer-token';
process.env.MAILER_FROM_EMAIL = 'test@test.com';
