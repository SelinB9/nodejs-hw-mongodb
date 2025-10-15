const express = require("express");
const router = express.Router();

//controllerı import ettik   
const { getContactController, getContactByIdController } = require('../controllers/contactsController');
const ctrlWrapper=require("../utils/ctrlWrapper")
// /contacts burada tanımlanmayacak!
// Çünkü server.js içinde app.use('/contacts', router) diye tanımlayacağız.


// GET /contacts route
  router.get('/', getContactController);

  //GET/contacts/:id  route
  router.get('/:contactId', ctrlWrapper(getContactByIdController));

module.exports = router;