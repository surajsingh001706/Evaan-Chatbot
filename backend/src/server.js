const app = require('./app');
const env = require('./config/env');
const connectDB = require('./config/db');
const logger = require('./utils/logger');

const startServer = async () => {

    await connectDB();


    const PORT = env.PORT || 5000;
    app.listen(PORT, () => {
        logger.info(`Server running in ${env.NODE_ENV} mode on port ${PORT}`);
    });
};

startServer();
