const express = require("express");
const router = express.Router();

//controllerı import ettik   
const { getContactController, getContactByIdController,createContactController,updateContactController,deleteContactController} = require('../controllers/contactsController');
const ctrlWrapper=require("../utils/ctrlWrapper")
// /contacts burada tanımlanmayacak!
// Çünkü server.js içinde app.use('/contacts', router) diye tanımlayacağız.


// GET /contacts route
  router.get('/', getContactController);

  //GET/contacts/:id  route
  router.get('/:contactId', ctrlWrapper(getContactByIdController));

//POST /
router.post('/', ctrlWrapper(createContactController)); //“/contacts” adresine POST isteği gelirse, onu createContactController fonksiyonuna gönder.”

//Patch /contacts/:id route
console.log("🟡 PATCH /:contactId route tanımlandı!");
router.patch('/:contactId', ctrlWrapper(updateContactController));

//DELETE /contacts/:id route
router.delete('/:contactId', ctrlWrapper(deleteContactController));
console.log("🟡 DELETE /:contactId route tanımlandı!");

module.exports = router;