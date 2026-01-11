const dotenv = require('dotenv');
const { z } = require('zod');

dotenv.config();

const envSchema = z.object({
    PORT: z.string().default('3000'),
    GEMINI_API_KEY: z.string().min(1, "GEMINI_API_KEY is required"),
    MONGO_URI: z.string().min(1, "MONGO_URI is required"),
    NODE_ENV: z.enum(['development', 'production', 'test']).default('development'),
});

const env = envSchema.parse(process.env);

module.exports = env;
