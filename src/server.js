const express = require("express");
const cors = require("cors");
const pino = require("pino-http");

 //controllerı import ettik   
const { getContactController, getContactByIdController } = require('./controllers/contactsController');


function setupServer() {
     const app = express();

  //middleware
  app.use(cors());
  app.use(pino());
  app.use(express.json()); // JSON body parsing,POST/PUT gibi JSON body’leri parse etmek için


  // GET /contacts route
  app.get('/contacts', getContactController);

  //GET/contacts/:id  route
  app.get('/contacts/:contactId', getContactByIdController);


 // 404 handler
 app.use((req, res, next) => {
 res.status(404).json({ message: 'Not found' });

 });

  return app;
 
}
  module.exports = { setupServer };