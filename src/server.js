const express = require("express");
const cors = require("cors");
const pino = require("pino-http");

const fs = require('fs');
const swaggerUi = require('swagger-ui-express');
const YAML = require('yaml');
const path = require('path');

const file = fs.readFileSync(path.join(process.cwd(), 'docs/openapi.yaml'), 'utf8');
const swaggerDocument = YAML.parse(file);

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

    //swagger
    app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerDocument));//Artık yukarıdaki swaggerDocument’i kullanıyoruz

    // 404 ve error handler
    app.use(notFoundHandler);
    app.use(errorHandler);

    return app;
}

module.exports = { setupServer };
