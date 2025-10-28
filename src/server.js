const express = require("express");
const cors = require("cors");
const pino = require("pino-http");


const contactsRouter = require("./routers/contacts");
const authRouter = require("./routers/auth");//register,login,refresh,logout işlemleri için router

const errorHandler = require("./middlewares/errorHandler");
const notFoundHandler = require("./middlewares/notFoundHandler");
const cookieParser = require("cookie-parser");

function setupServer() {
    const app = express();

    app.use(cors());
    app.use(pino());
    app.use(express.json());  // JSON body için
    app.use(cookieParser());   // Cookie okumak için

    // router
    app.use('/contacts', contactsRouter);
    app.use('/auth', authRouter); 

    // 404 ve error handler
    app.use(notFoundHandler);
    app.use(errorHandler);

    return app;
}

module.exports = { setupServer };
