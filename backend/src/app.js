const express = require('express');
const cors = require('cors');
const chatRoutes = require('./routes/chat.routes');
const { errorHandler } = require('./middlewares/error.middleware');

const app = express();

app.use(cors({ origin: '*' }));
app.use(express.json());

app.get('/', (req, res) => {
    res.send('Evaan API is running');
});


app.use('/api/auth', require('./routes/auth.routes'));
app.use('/api/chat', chatRoutes);


app.use(errorHandler);

module.exports = app;
