const express = require("express");
const cors = require("cors");
const pino = require("pino-http");

const contactsRouter = require("./routers/contacts");
const errorHandler = require("./middlewares/errorHandler");
const notFoundHandler = require("./middlewares/notFoundHandler");

function setupServer() {
    const app = express();

    app.use(cors());
    app.use(pino());
    app.use(express.json());

    // router
    app.use('/contacts', contactsRouter);

    // 404 ve error handler
    app.use(notFoundHandler);
    app.use(errorHandler);

    return app;
}

module.exports = { setupServer };
