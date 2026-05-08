const dotenv = require('dotenv');
dotenv.config();

module.exports = {
    RESEND_API_KEY: process.env.RESEND_API_KEY,
    FROM_EMAIL: process.env.FROM_EMAIL || 'onboarding@resend.dev',
    RABBITMQ_URL: process.env.RABBITMQ_URL || 'amqp://localhost',
    DB_HOST: process.env.DB_HOST,
    DB_USER: process.env.DB_USER,
    DB_PASSWORD: process.env.DB_PASSWORD,
    DB_NAME: process.env.DB_NAME,
    DB_DIALECT: process.env.DB_DIALECT || 'mysql',
};
