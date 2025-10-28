const express = require("express");
const router = express.Router();
//controllerı import ettik   
const { getContactController, getContactByIdController,createContactController,updateContactController,deleteContactController} = require('../controllers/contactsController');
const ctrlWrapper=require("../utils/ctrlWrapper")
// /contacts burada tanımlanmayacak!
// Çünkü server.js içinde app.use('/contacts', router) diye tanımlayacağız.

const {createContactSchema, updateContactSchema}=require("../validation/contactsSchemas")
const  validateBody  = require("../middlewares/validateBody")
const isValidId = require("../middlewares/isValidId");
const { authenticate } = require('../middlewares/authenticate');

router.use(authenticate);//bu middleware tüm contact rotaları için geçerli idler dahil en başa yazdım ondan

// GET /contacts route
  router.get('/', getContactController);

  //GET/contacts/:id  route
  router.get('/:contactId', isValidId,ctrlWrapper(getContactByIdController));

//POST /
router.post('/', validateBody(createContactSchema),ctrlWrapper(createContactController)); //“/contacts” adresine POST isteği gelirse, onu createContactController fonksiyonuna gönder.”

//Patch /contacts/:id route
console.log("🟡 PATCH /:contactId route tanımlandı!");
router.patch('/:contactId', isValidId,validateBody(updateContactSchema),ctrlWrapper(updateContactController));

//DELETE /contacts/:id route
router.delete('/:contactId', isValidId,ctrlWrapper(deleteContactController));
console.log("🟡 DELETE /:contactId route tanımlandı!");

module.exports = router;